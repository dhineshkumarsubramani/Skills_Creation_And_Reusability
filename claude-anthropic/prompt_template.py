import os
from langchain_core.prompts import PromptTemplate
from langchain.chat_models import init_chat_model
from langchain_anthropic import ChatAnthropic
from dotenv import load_dotenv
 
load_dotenv(dotenv_path=".env", override=True)

llmgw_api_key = os.getenv("LLMGW_API_KEY")
llmgw_base_url = os.getenv("LLMGW_BASE_URL", "https://llmgwext-wp.tekstac.com/")


 
template = PromptTemplate(

    input_variables=["topic", "style"],

    template="Explain {topic} in {style} style."

)
 
template = PromptTemplate.from_template("Explain {topic} in {style} style.")
 
# Inspect what the prompt looks like BEFORE sending to LLM

filled = template.invoke({"topic": "AI", "style": "simple"})

print("Type :", type(filled).__name__)   # StringPromptValue

print("Value:", filled.text)             # the final string
 
# Create LLM

llm = ChatAnthropic(

    model="global.anthropic.claude-haiku-4-5-20251001-v1:0",

    temperature=0.3,

    anthropic_api_key=llmgw_api_key,

    base_url=llmgw_base_url,

)

 
# Chain template with LLM and get response

chain = template | llm

response = chain.invoke({"topic": "AI", "style": "simple"})

print(response.content)
 