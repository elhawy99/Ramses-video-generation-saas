const express = require('express');
const axios = require('axios');
const Video = require('../models/Video');
const User = require('../models/User');

const router = express.Router();

// Get user videos
router.get('/:userId', async (req, res) => {
  try {
    const videos = await Video.find({ userId: req.params.userId }).sort({ createdAt: -1 });
    res.json(videos);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Generate video with Replicate API
router.post('/generate-video', async (req, res) => {
  try {
    const { userId, prompt, quality } = req.body;

    // Validate inputs
    if (!userId || !prompt) {
      return res.status(400).json({ message: 'User ID and prompt are required' });
    }

    // Check user has credits
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Determine credit cost based on quality
    const creditCosts = {
      standard: 10,
      hd: 20,
      '4k': 50,
    };
    const creditCost = creditCosts[quality] || 10;

    if (user.credits < creditCost) {
      return res.status(400).json({
        message: `Insufficient credits. You have ${user.credits}, but need ${creditCost}`,
      });
    }

    // Call Replicate API to generate video
    const replicateResponse = await axios.post(
      'https://api.replicate.com/v1/predictions',
      {
        version: '1e205ea73084bd17a5ad3cb5c1b03e28ac9778fac5054054131eae00676d9ed8',
        input: {
          prompt: prompt,
          negative_prompt: 'low quality, distorted, blurry, watermark',
          num_frames: 148,
          fps: 24,
          seed: Math.floor(Math.random() * 1000000),
        },
      },
      {
        headers: {
          'Authorization': `Bearer ${process.env.REPLICATE_API_TOKEN}`,
          'Content-Type': 'application/json',
        },
      }
    );

    const predictionId = replicateResponse.data.id;

    // Save video record to database
    const video = new Video({
      userId,
      title: prompt.substring(0, 100),
      description: prompt,
      status: 'processing',
      quality,
      creditsUsed: creditCost,
      replicateId: predictionId,
    });

    await video.save();

    // Deduct credits immediately
    user.credits -= creditCost;
    user.videosCreated += 1;
    await user.save();

    // Return success response
    res.status(201).json({
      success: true,
      message: 'Video generation started!',
      videoId: video._id,
      creditsRemaining: user.credits,
      estimatedTime: quality === '4k' ? '2 minutes' : quality === 'hd' ? '1 minute' : '30 seconds',
    });
  } catch (error) {
    console.error('Video generation error:', error);
    res.status(500).json({ 
      message: error.response?.data?.detail || error.message || 'Failed to generate video'
    });
  }
});

// Check video generation status
router.get('/status/:videoId', async (req, res) => {
  try {
    const video = await Video.findById(req.params.videoId);

    if (!video) {
      return res.status(404).json({ message: 'Video not found' });
    }

    if (!video.replicateId) {
      return res.status(400).json({ message: 'Video has no Replicate ID' });
    }

    // Check status from Replicate API
    const replicateResponse = await axios.get(
      `https://api.replicate.com/v1/predictions/${video.replicateId}`,
      {
        headers: {
          'Authorization': `Bearer ${process.env.REPLICATE_API_TOKEN}`,
        },
      }
    );

    const prediction = replicateResponse.data;

    // Update video record if status changed
    if (prediction.status === 'succeeded' && prediction.output) {
      video.videoUrl = prediction.output[0] || prediction.output;
      video.status = 'completed';
      video.duration = Math.round(prediction.metrics?.predict_time || 0);
      await video.save();
    } else if (prediction.status === 'failed') {
      video.status = 'failed';
      video.error = prediction.error || 'Unknown error';
      await video.save();
    }

    res.json({
      videoId: video._id,
      status: video.status,
      replicateStatus: prediction.status,
      videoUrl: video.videoUrl,
      error: video.error,
      createdAt: video.createdAt,
      title: video.title,
    });
  } catch (error) {
    console.error('Status check error:', error);
    res.status(500).json({ message: error.message });
  }
});

// Delete video
router.delete('/:videoId', async (req, res) => {
  try {
    const video = await Video.findByIdAndDelete(req.params.videoId);
    if (!video) {
      return res.status(404).json({ message: 'Video not found' });
    }
    res.json({ message: 'Video deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get video details
router.get('/details/:videoId', async (req, res) => {
  try {
    const video = await Video.findById(req.params.videoId);
    if (!video) {
      return res.status(404).json({ message: 'Video not found' });
    }
    res.json(video);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
