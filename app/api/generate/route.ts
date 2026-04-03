import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.DEEPSEEK_API_KEY || process.env.OPENAI_API_KEY || "",
  baseURL: "https://api.deepseek.com/v1",
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { formData } = body;

    const prompt = `You are an expert assessment designer AI. Generate an organized question bank based on the following information:

**Question Bank Details:**
- Topic/Subject: ${formData.topic}
- Grade Level: ${formData.gradeLevel}
- Question Types Needed: ${formData.questionTypes}
- Difficulty Distribution: ${formData.difficultyDistribution}
- Number of Questions: ${formData.numQuestions}
- Bloom's Taxonomy Level: ${formData.bloomsLevel}
- Common Misconceptions: ${formData.misconceptions}

Generate a detailed markdown document with the following sections:

# 📝 Question Bank

## Question Overview
(Topic summary and scope)

## 🟢 Easy Questions (Level 1-2)
(Knowledge/Comprehension - factual recall)

## 🟡 Medium Questions (Level 3-4)
(Application/Analysis - applied thinking)

## 🔴 Hard Questions (Level 5-6)
(Synthesis/Evaluation - deep thinking)

## ✅ Answer Key
(Correct answers with brief explanations)

## 🧠 Bloom's Taxonomy Mapping
(How questions map to cognitive levels)

## ❌ Common Wrong Answer Distractors
(Misconception-based distractors with why they're wrong)

## 📋 Rubric for Open-Ended Questions
(Grading criteria for free-response items)

## 💻 Digital Quiz Format Suggestions
(Platform recommendations and formatting tips)

Use clear formatting with question numbers and appropriate difficulty indicators.`;

    const completion = await openai.chat.completions.create({
      model: "deepseek-chat",
      messages: [{ role: "user", content: prompt }],
    });

    const output = completion.choices[0]?.message?.content || "Generation failed.";
    return Response.json({ output });
  } catch (error: any) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}