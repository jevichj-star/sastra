import OpenAI from 'openai';

export default async (req) => {
  const { prompt } = await req.json();
  const openai = new OpenAI();
  
  const response = await openai.responses.create({
    model: 'gpt-6.3-astra',
    input: prompt,
  });

  return Response.json({ reply: response.output_text });
};
