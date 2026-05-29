@echo off
setlocal
cd /d "%~dp0"
if not exist .env.local (
  > .env.local echo VITE_SUPABASE_URL=""
  >> .env.local echo VITE_SUPABASE_ANON_KEY=""
  >> .env.local echo GEMINI_API_KEY=""
  >> .env.local echo OPENAI_API_KEY=""
  >> .env.local echo OPENAI_MODEL="gpt-5.4-mini"
  >> .env.local echo APP_URL="http://localhost:3000"
)
notepad .env.local
