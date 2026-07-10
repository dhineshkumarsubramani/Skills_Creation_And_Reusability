"""
Claude Haiku model integration using LangChain framework.
"""

import os
import requests
from dotenv import load_dotenv
from langchain_anthropic import ChatAnthropic

from langchain_core.messages import HumanMessage, SystemMessage

# Load environment variables from .env file
load_dotenv(dotenv_path=".env", override=True)

# Set your Anthropic API key
api_key = os.environ.get("LLMGW_API_KEY")
api_base_url = os.environ.get("LLMGW_BASE_URL")
api_haiku_model = os.environ.get("CLAUDE_HAIKU_MODEL")

#print(f"API Key: {api_key}")
print(f"API Base URL: {api_base_url}")
print(f"API Haiku Model: {api_haiku_model}")
if not api_key:
    raise ValueError(
        "Please set the CLAUDE_ANTHROPIC_API_KEY environment variable "
        "or update the api_key variable in this script."
    )

# Initialize the Claude Haiku model via LiteLLM proxy
llm = ChatAnthropic(
    model=api_haiku_model,
    temperature=0.7,
    max_tokens=1024,
    api_key=api_key,
    base_url=api_base_url
)

def call_claude_haiku(prompt, system_message=None):
    """
    Call Claude Haiku model with a prompt and optional system message.

    Args:
        prompt (str): The user prompt to send to the model
        system_message (str, optional): Optional system message to set context

    Returns:
        str: The model's response
    """
    messages = []
    print("Calling Claude Haiku invoke function...\n")
    if system_message:
        messages.append(SystemMessage(content=system_message))

    messages.append(HumanMessage(content=prompt))

    response = llm.invoke(messages)
    return response.content


if __name__ == "__main__":
    # Example usage
    print("Calling Claude Haiku via LangChain...\n")

    # Simple example
    response = call_claude_haiku(
        prompt="Explain what is artificial intelligence in one paragraph.",
        system_message="You are a helpful AI assistant."
    )

    print("Response:")
    print(response)
    print("\n" + "="*50 + "\n")

    # Another example with a different prompt
    response2 = call_claude_haiku(
        prompt="What are the three main types of machine learning?"
    )

    print("Response 2:")
    print(response2)


    print("$$$$$$$$$$Batch function call$$$$$$$$$$")
    question=[
        "What is AI?",
        "What is ML?"
        "What is Claude Haiku model?",
        "What is lanchain?",
        "What is claude anthropic?",
    ]
    response3 = llm.batch([
        HumanMessage(content=q) for q in question
    ])
    print(response3)