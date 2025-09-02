export const correctRatesData = `01 Sep 2025 #169
Country|Currency|Amount|Code|Rate
Australia|dollar|1|AUD|13.669
Brazil|real|1|BRL|3.845
Bulgaria|lev|1|BGN|12.496
Canada|dollar|1|CAD|15.177
China|renminbi|1|CNY|2.925
Denmark|krone|1|DKK|3.274
EMU|euro|1|EUR|24.440`;

export const invalidNumberOfMinimumLinesRatesData = `01 Sep 2025 #169
Country|Currency|Amount|Code|Rate`;

export const invalidMetaRatesData = `01-Sep 2025 #169
Country|Currency|Amount|Code|Rate
Australia|dollar|1|AUD|13.669`;

export const invalidColumnsRatesData = `01 Sep 2025 #169
Currency|Country||Amount|Code|Rate
Australia|dollar|1|AUD|13.669`;

export const invalidRateLinesRatesData = `01 Sep 2025 #169
Country|Currency|Amount|Code|Rate
Australia|dollar|1|AUD|13.669
Brazil|real|1|BRL|3.845
Bulgaria|lev|1|BGN|12.496
Canadadollar|1|CAD|15.177
China||1|CNY|2.925|renminbi
Denmark|1|krone|DKK|3.274
EMU|euro|1|EUR|24.440`;