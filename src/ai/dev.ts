'use server';
import { config } from 'dotenv';
config();

import '@/ai/flows/sentiment-based-alerts.ts';
import '@/ai/flows/summarize-protocol-risk.ts';
import '@/ai/flows/assess-protocol-details.ts';
