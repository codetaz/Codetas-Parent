"use client";

import emailjs from "@emailjs/browser";

let initialized = false;

export type EmailJsContactConfig = {
  serviceId: string;
  contactTemplateId: string;
  publicKey: string;
};

function assertEmailJsConfig(config: EmailJsContactConfig) {
  if (!config.serviceId || !config.contactTemplateId || !config.publicKey) {
    throw new Error("Missing EmailJS environment variables.");
  }
}

function initializeEmailJs(publicKey: string) {
  if (initialized) return;

  emailjs.init({ publicKey });
  initialized = true;
}

export function sendContactEmail(form: HTMLFormElement, config: EmailJsContactConfig) {
  assertEmailJsConfig(config);

  initializeEmailJs(config.publicKey);

  return emailjs.sendForm(config.serviceId, config.contactTemplateId, form, {
    publicKey: config.publicKey,
  });
}
