import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: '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',
  baseURL: 'https://integrate.api.nvidia.com/v1',
})
 
async function main() {
  const completion = await openai.chat.completions.create({
    model: "minimaxai/minimax-m2.7",
    messages: [{"role":"user","content":" what is maximum size of context in this conversation"}],
    temperature: 1,
    top_p: 0.95,
    top_k: 40,
    max_tokens: 8192,
    stream: true
  })
   
  for await (const chunk of completion) {
    process.stdout.write(chunk.choices[0]?.delta?.content || '')
    
  }
  
}

main();

