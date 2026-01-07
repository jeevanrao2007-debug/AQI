
import React from 'react';
import { AQICategory, HealthGuideline } from './types';

export const HEALTH_GUIDELINES: Record<AQICategory, HealthGuideline> = {
  [AQICategory.GOOD]: {
    category: AQICategory.GOOD,
    color: 'text-emerald-700',
    bgColor: 'bg-emerald-100',
    general: 'Air quality is considered satisfactory, and air pollution poses little or no risk.',
    children: 'Enjoy outdoor activities freely.',
    elderly: 'No special precautions required.',
    asthma: 'No special precautions required.'
  },
  [AQICategory.MODERATE]: {
    category: AQICategory.MODERATE,
    color: 'text-amber-700',
    bgColor: 'bg-amber-100',
    general: 'Air quality is acceptable; however, for some pollutants there may be a moderate health concern for a very small number of people who are unusually sensitive to air pollution.',
    children: 'Reduce prolonged or heavy exertion outdoors.',
    elderly: 'Active people and those with respiratory disease should limit outdoor exertion.',
    asthma: 'Stay vigilant for symptoms like coughing or shortness of breath.'
  },
  [AQICategory.POOR]: {
    category: AQICategory.POOR,
    color: 'text-orange-700',
    bgColor: 'bg-orange-100',
    general: 'Members of sensitive groups may experience health effects. The general public is not likely to be affected.',
    children: 'Avoid long-duration outdoor activities.',
    elderly: 'Limit time spent outdoors, especially during peak traffic hours.',
    asthma: 'Keep inhalers handy and minimize strenuous outdoor work.'
  },
  [AQICategory.SEVERE]: {
    category: AQICategory.SEVERE,
    color: 'text-rose-700',
    bgColor: 'bg-rose-100',
    general: 'Health alert: everyone may experience more serious health effects.',
    children: 'Stop all outdoor activities. Stay indoors.',
    elderly: 'Remain indoors with air purification if possible.',
    asthma: 'Strictly avoid outdoor exposure. Monitor health closely.'
  },
  [AQICategory.UNSPECIFIED]: {
    category: AQICategory.UNSPECIFIED,
    color: 'text-slate-700',
    bgColor: 'bg-slate-100',
    general: 'Data currently unavailable for this location.',
    children: 'N/A',
    elderly: 'N/A',
    asthma: 'N/A'
  }
};
