// src/routes/sendRoutes.js
const express = require("express");
const router = express.Router();
const { sendMessage } = require("../api/tellixSend");
const { TEMPLATE_PRESETS } = require("../config/templateConfig");
const {
  SENDER_NUMBER,
  JOURNEY_ID,
  TEMPLATE_ID,
  CALLBACK_URL,
  DEFAULT_DEPT_ID
} = require("../config/env");

/**
 * Helper to resolve template parameters from request
 * Priority: Request Body (Direct) > Preset > Environment/Defaults
 */
function resolveMessageParams(body) {
  let templateId = body.templateId || body.message?.template?.templateId;
  let media = body.media || body.message?.template?.media;
  let metaData = body.metaData || {};

  // If a preset is specified, load defaults from it
  if (body.preset && TEMPLATE_PRESETS[body.preset]) {
    const preset = TEMPLATE_PRESETS[body.preset];
    if (!templateId) templateId = preset.templateId;
    if (!media && preset.defaultMedia) media = preset.defaultMedia;
  }

  // Fallback to Env if still not set
  if (!templateId) templateId = TEMPLATE_ID;

  return { templateId, media, metaData };
}

// Unified Send Route (Text & Media & Presets)
router.post("/", async (req, res, next) => {
  try {
    if (!req.body || !req.body.to) {
      return res.status(400).json({ error: "Missing required field: to" });
    }

    const { templateId, media, metaData } = resolveMessageParams(req.body);

    const payload = {
      from: SENDER_NUMBER,
      to: req.body.to,
      journeyId: req.body.journeyId || JOURNEY_ID,
      deptId: req.body.deptId || DEFAULT_DEPT_ID,
      callbackUrl: req.body.callbackUrl || CALLBACK_URL,
      message: {
        template: {
          templateId: templateId,
          ...(req.body.parameterValues || req.body.message?.template?.parameterValues
            ? { parameterValues: req.body.parameterValues || req.body.message?.template?.parameterValues }
            : {}),
          ...(media ? { media } : {})
        }
      },
      ...(Object.keys(metaData).length > 0 ? { metaData } : {})
    };

    const data = await sendMessage(payload);
    res.json(data);
  } catch (err) {
    next(err);
  }
});

// Backward compatibility: /text (Enhanced)
router.post("/text", async (req, res, next) => {
  try {
    // Re-route to main handler logic for consistency, but keep endpoint
    // manually constructing body for the shared logic if needed, 
    // or just reuse the logic inline.
    // For simplicity and DRY, I'll call the shared logic logic.

    req.body.templateId = req.body.templateId || TEMPLATE_ID;

    // Forward to the main logic (we can extract the handler, 
    // but let's just duplicate the small setup or redirect internally)
    // Actually, let's just copy the logic since it's cleaner than internal redirects.

    const { templateId, metaData } = resolveMessageParams(req.body);

    const payload = {
      from: SENDER_NUMBER,
      to: req.body.to,
      journeyId: req.body.journeyId || JOURNEY_ID,
      deptId: req.body.deptId || DEFAULT_DEPT_ID,
      callbackUrl: req.body.callbackUrl || CALLBACK_URL,
      message: {
        template: {
          templateId: templateId,
          parameterValues: req.body.parameterValues || {}
        }
      },
      ...(Object.keys(metaData).length > 0 ? { metaData } : {})
    };

    const data = await sendMessage(payload);
    res.json(data);
  } catch (err) {
    next(err);
  }
});

// Backward compatibility: /media (Enhanced)
router.post("/media", async (req, res, next) => {
  try {
    if (!req.body || !req.body.to) {
      return res.status(400).json({ error: "Missing required field: to" });
    }

    const { templateId, media, metaData } = resolveMessageParams(req.body);

    // Media is required for this route per contract, unless preset provided it
    if (!media) {
      return res.status(400).json({ error: "Missing media payload." });
    }

    const payload = {
      from: SENDER_NUMBER,
      to: req.body.to,
      journeyId: req.body.journeyId || JOURNEY_ID,
      deptId: req.body.deptId || DEFAULT_DEPT_ID,
      callbackUrl: req.body.callbackUrl || CALLBACK_URL,
      message: {
        template: {
          templateId: templateId,
          ...(req.body.parameterValues ? { parameterValues: req.body.parameterValues } : {}),
          media
        }
      },
      ...(Object.keys(metaData).length > 0 ? { metaData } : {})
    };

    const data = await sendMessage(payload);
    res.json(data);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
