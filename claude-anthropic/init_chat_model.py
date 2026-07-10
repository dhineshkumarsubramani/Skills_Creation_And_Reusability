import os
from langchain.chat_models import init_chat_model
from dotenv import load_dotenv
 
load_dotenv(dotenv_path=".env", override=True)

llmgw_api_key = os.getenv("LLMGW_API_KEY")
llmgw_base_url = os.getenv("LLMGW_BASE_URL", "https://llmgwext-wp.tekstac.com/")

 
# ── 1. Basic usage ──────────────────────────────────────────────────────────
llm = init_chat_model(
    model="global.anthropic.claude-haiku-4-5-20251001-v1:0",
    model_provider="anthropic",   # tell LangChain which provider to use
    temperature=1.0,
    max_tokens=300,
    anthropic_api_key=llmgw_api_key,
    base_url=llmgw_base_url,
)
 
response = llm.invoke("What is LangChain in one sentence?")
print("Claude:", response.content)
print()