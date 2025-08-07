---
title: "Kicking Off Cartfullofx: Project #1 – Building a Smart Bird Feeder (or Security!) Cam with ESP32-CAM"
slug: "esp32-cam-smart-bird-feeder-project"
description: "Welcome to my first project post! Building an AI-powered camera for backyard bird watching using ESP32-CAM and Cloudflare Workers AI."
pubDate: 2025-08-07
category: "projects"
tags: ["ESP32", "IoT", "AI", "Camera", "Bird Watching", "Cloudflare", "DIY"]
featured: true
heroImage: "/images/esp32-cam-project-hero.jpg"
difficulty: "intermediate"
timeToComplete: "2-3 hours"
materials: [
  "ESP32-CAM camera board",
  "HC-SR505 PIR Motion Sensor",
  "MicroSD card",
  "FTDI programmer",
  "Jumper wires",
  "Weatherproof enclosure"
]
products: [
  {
    name: "ESP32-CAM WiFi + Bluetooth Camera Module",
    asin: "B07S5PVZKV",
    price: 9.99,
    store: "Amazon"
  },
  {
    name: "HC-SR505 Mini Infrared PIR Motion Sensor",
    asin: "B07KZW86YR", 
    price: 6.99,
    store: "Amazon"
  }
]
---

Welcome to **Cartfullofx.com**—my online notebook for everything I buy, build, and break (and sometimes even finish). There's nothing quite like finally putting a long-hoarded gadget to use, and today's first official project post does just that: dusting off my ESP32-CAM and putting it to work as an AI-powered camera for my garden.

## Why This Project?

I love watching the birds that stop by our backyard in Michigan—and as a tinkerer, I've always wanted to log who visits and when (plus, let's be real, catch the squirrels in the act). My goal? Build a weatherproof, Wi-Fi-connected camera that snaps photos and, using cloud AI, tells me which critters have dropped by.

## What You'll Need

I'm starting simple:

### For the core of the project:
**ESP32-CAM camera board** ([Amazon affiliate link](https://amazon.com/dp/B07S5PVZKV?tag=cozyartz05-20))  
This is the brains and camera in one—and it only costs a few bucks!

### Planning security camera upgrades later?
**HC-SR505 Mini Infrared PIR Motion Sensor** ([Amazon affiliate link](https://amazon.com/dp/B07KZW86YR?tag=cozyartz05-20))  
This tiny, cheap sensor is great for motion-detecting smart cams (here for my next build).

> **Heads up:** Both links above are Amazon affiliate links—if you buy something after clicking, it helps support Cartfullofx (for more gadgets, snacks, or domain renewals—no extra cost to you!)

## Project Roadmap

**Step 1:** Get the ESP32-CAM snapping photos at regular intervals.

**Step 2:** Send those images up to the cloud (I'll use Cloudflare Workers/AI).

**Step 3:** Run object (or bird!) detection with AI, powered by models like ResNet-50.

**Step 4:** Display the results and best photos in a simple dashboard—so I can see who stopped by, and when.

## Why ESP32-CAM?

It's small, it's cheap, it's Wi-Fi ready, and the image quality is surprisingly good for the price. There's a huge ecosystem of open source code for it, and it's a classic for both IoT beginners and advanced builders.

## Why Cloudflare AI?

Big companies use cloud AI for surveillance—but now it's accessible for hobbyists, too. Cloudflare's Workers AI lets anyone run powerful models (like object or animal detection) at low cost, without a heavy duty server at home.

## So… Is This Security Cam or Bird Nerd Cam?

Honestly? Both. Right now I'm focused on a fun bird feeder monitor, but I'll definitely be adding motion sensors and security features (so keep an eye out for that project update!).

## Stay Tuned

If you love birds, projects, or want to follow an honest journey with hardware and coding (mistakes, dead ends, and "aha!" moments included), bookmark this site! Future posts will cover:

- Wiring up the ESP32-CAM
- Setting up Cloudflare Workers AI  
- Building a simple (but mobile-friendly) photo dashboard
- Lessons learned, bugs, and ideas for improvements

Thanks for reading the very first post on **Cartfullofx.com**!

If you have suggestions, want to see more sensor/camera builds, or just want to say hi, leave a comment.

Happy building—and happy birdwatching! 🐦📹

---

*As an Amazon Associate, I earn from qualifying purchases. Price and availability may change.*