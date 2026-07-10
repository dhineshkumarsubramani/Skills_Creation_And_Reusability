"""
Claude Haiku model integration using LangChain framework.
"""

import os
import requests
from dotenv import load_dotenv
from langchain_openai import ChatOpenAI
from langchain_core.messages import HumanMessage, SystemMessage

# Load environment variables from .env file
load_dotenv(dotenv_path="claudeapitest/.env", override=True)

# Set your Anthropic API key
api_key = os.environ.get("ANTHROPIC_API_KEY")

if not api_key:
    raise ValueError(
        "Please set the ANTHROPIC_API_KEY environment variable "
        "or update the api_key variable in this script."
    )

# Initialize the Claude Haiku model via LiteLLM proxy
llm = ChatOpenAI(
    model="global.anthropic.claude-haiku-4-5-20251001-v1:0",
    temperature=0.7,
    max_tokens=1024,
    api_key=api_key,
    base_url="https://llmgwext-wp.tekstac.com/v1"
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