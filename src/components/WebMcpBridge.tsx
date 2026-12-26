'use client';

import { useEffect } from 'react';
import { SITE_CONFIG } from '@/lib/site-config';
import { PUBLIC_SERVICES } from '@/lib/agency-knowledge';

interface ModelContextTool {
  name: string;
  description: string;
  inputSchema: {
    type: 'object';
    properties: Record<string, { type: string; description: string }>;
    required?: string[];
  };
  execute: (args?: Record<string, unknown>) => Promise<string> | string;
}

interface ModelContextAPI {
  registerTool?: (tool: ModelContextTool) => void;
  unregisterTool?: (name: string) => void;
}

/**
 * Progressively registers read-only WebMCP tools when supported by the browser
 * (zero UI footprint, zero impact on standard browsers).
 */
export default function WebMcpBridge() {
  useEffect(() => {
    const doc = document as Document & { modelContext?: ModelContextAPI };
    const nav = navigator as Navigator & { modelContext?: ModelContextAPI };
    const modelContext = doc.modelContext ?? nav.modelContext;
    if (!modelContext || typeof modelContext.registerTool !== 'function') return;

    const registered: string[] = [];

    const register = (tool: ModelContextTool) => {
      try {
        modelContext.registerTool?.(tool);
        registered.push(tool.name);
      } catch {
        // Ignore duplicate registration or unsupported origin trial states
      }
    };

    register({
      name: 'get_vineb_services_and_pricing',
      description:
        'List Vine B Digital services, transparent starting INR prices, delivery timelines, and service URLs in Delhi NCR & Ghaziabad.',
      inputSchema: {
        type: 'object',
        properties: {
          query: {
            type: 'string',
            description: 'Optional keyword to filter services (e.g., seo, shopify, crm, website, ads).',
          },
        },
      },
      execute: async (args) => {
        const q = typeof args?.query === 'string' ? args.query.trim().toLowerCase() : '';
        const list = q
          ? PUBLIC_SERVICES.filter(
              (s) =>
                s.name.toLowerCase().includes(q) ||
                s.summary.toLowerCase().includes(q) ||
                s.slug.toLowerCase().includes(q)
            )
          : PUBLIC_SERVICES;
        return JSON.stringify({
          agency: SITE_CONFIG.brandName,
          location: SITE_CONFIG.address.full,
          currency: 'INR',
          services: list.map((s) => ({
            name: s.name,
            startingPrice: s.startingPriceInr,
            billingModel: s.billingModel,
            deliveryTimeline: s.deliveryTimeline,
            summary: s.summary,
            url: `${SITE_CONFIG.domain}/start/${s.slug}`,
          })),
        });
      },
    });

    register({
      name: 'get_vineb_contact_info',
      description:
        'Return official Vine B Digital office address, phone/WhatsApp number, email, booking URL, and MSME registration details.',
      inputSchema: {
        type: 'object',
        properties: {},
      },
      execute: async () =>
        JSON.stringify({
          brandName: SITE_CONFIG.brandName,
          phone: SITE_CONFIG.phoneDisplay,
          email: SITE_CONFIG.email,
          address: SITE_CONFIG.address.full,
          udyamNumber: SITE_CONFIG.udyamNumber,
          bookingUrl: SITE_CONFIG.calBookingUrl,
          projectBriefUrl: `${SITE_CONFIG.domain}/start`,
        }),
    });

    return () => {
      for (const name of registered) {
        try {
          modelContext.unregisterTool?.(name);
        } catch {
          // Ignore teardown errors
        }
      }
    };
  }, []);

  return null;
}
