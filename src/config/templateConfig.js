// src/config/templateConfig.js

const TEMPLATE_PRESETS = {
  NORMAL_SMS: {
    templateId: "01kc1kc39q7xvspg69dx74atpv",
    description: "Standard SMS Template"
  },
  NORMAL_SMS_TEMP: {
    templateId: "01kc1k92aywswz567rs44we5d6",
    description: "Temporary Normal SMS"
  },
  MEER_TESTING: {
    templateId: "01kc1k5c7kwae561g0jxvqvyqg",
    description: "Testing Template for Meer"
  },
  MERASUNAAR: {
    templateId: "01kc1k28tj0a92ta2jsgbnferf",
    description: "MeraSunaar Brand Template"
  },
  WELCOME_NEW_2: {
    templateId: "01kc3fnmsy2h63c10cwdtw3vqv",
    description: "Welcome Message V2 (Requires Media)",
    defaultMedia: {
      type: "IMAGE",
      url: "https://mineralsbase.com/wp-content/uploads/2025/05/100-kg-gold-price.jpeg",
      fileName: "100-kg-gold-price"
    }
  },
  WELCOME_NEW: {
    templateId: "01kc3ffhddmbrypnky1x136y1r",
    description: "Welcome Message V1 (Requires Media)",
    defaultMedia: {
      type: "IMAGE",
      url: "https://mineralsbase.com/wp-content/uploads/2025/05/100-kg-gold-price.jpeg",
      fileName: "100-kg-gold-price"
    }
  },
  MEER_TEST_2: {
    templateId: "01kbc5qm6mv121spcbk5esx1qp",
    description: "Meer Test 2 (Requires Media)",
    defaultMedia: {
      type: "IMAGE",
      url: "https://mineralsbase.com/wp-content/uploads/2025/05/100-kg-gold-price.jpeg",
      fileName: "100-kg-gold-price"
    }
  }
};

module.exports = { TEMPLATE_PRESETS };
