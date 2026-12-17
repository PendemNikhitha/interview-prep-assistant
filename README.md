# LLM-Powered Intelligent Interview Preparation Assistant

An AI-based platform for technical, HR, and coding interview preparation using
LLMs and Retrieval-Augmented Generation (RAG).

## Tech Stack
React · Node.js (Express) · FastAPI · MongoDB · FAISS/ChromaDB

## Structure
- `frontend/`   React dashboard
- `backend/`    Node.js API (auth, users, MongoDB)
- `ai-service/` FastAPI service (RAG, evaluation, ATS scoring)

## Team
- P. Nikhitha (23B81A05GC)
- S. Sahithi (23B81A05GJ)
- M. Keerthana (23B81A05FU)

## Setup
Instructions coming soon.
## Datasets

Interview question data is adapted from the "AskedBefore CS Interview Questions"
dataset by adithegod (Hugging Face:
https://huggingface.co/datasets/adithegod/asked_before_cs_interview_questions),
licensed under CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/).
The data was converted to this project's schema, restricted to technical and HR
subjects, and extended with LLM-generated reference answers (marked in the
`source` column of each row) and team-written questions.

## AI service: build the knowledge base

The vector store is not committed to Git. After cloning, run this from `ai-service/`
to build it:

    python -m app.rag.ingest data/questions/askedbefore_answered.csv
