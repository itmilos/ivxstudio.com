import { generateMarketingImage } from './openai';
import { uploadImageToSanity } from './sanity';

export async function generateAndUploadImage(topic: string, filename: string): Promise<string> {
  const imageUrl = await generateMarketingImage(topic);

  const response = await fetch(imageUrl);
  if (!response.ok) throw new Error('Failed to fetch generated image');

  const buffer = Buffer.from(await response.arrayBuffer());
  const assetId = await uploadImageToSanity(buffer, `${filename}.png`);

  return assetId;
}
