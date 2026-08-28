package main

import (
	"context"
	"fmt"
	"log"

	"github.com/modelcontextprotocol/go-sdk/mcp"
)

type AddInput struct {
	A float64 `json:"a" jsonschema:"the first number"`
	B float64 `json:"b" jsonschema:"the second number"`
}

type AddOutput struct {
	Result float64 `json:"result" jsonschema:"the sum of a and b"`
}

type GreetInput struct {
	Name string `json:"name" jsonschema:"the person to greet"`
}

type GreetOutput struct {
	Message string `json:"message" jsonschema:"the greeting message"`
}

func add(_ context.Context, _ *mcp.CallToolRequest, input AddInput) (*mcp.CallToolResult, AddOutput, error) {
	return nil, AddOutput{Result: input.A + input.B}, nil
}

func greet(_ context.Context, _ *mcp.CallToolRequest, input GreetInput) (*mcp.CallToolResult, GreetOutput, error) {
	if input.Name == "" {
		return nil, GreetOutput{}, fmt.Errorf("name must not be empty")
	}
	return nil, GreetOutput{Message: "Hello, " + input.Name + "!"}, nil
}

func main() {
	server := mcp.NewServer(
		&mcp.Implementation{Name: "go-learning-server", Version: "1.0.0"},
		nil,
	)
	mcp.AddTool(server, &mcp.Tool{Name: "add", Description: "Add two numbers"}, add)
	mcp.AddTool(server, &mcp.Tool{Name: "greet", Description: "Create a greeting"}, greet)

	if err := server.Run(context.Background(), &mcp.StdioTransport{}); err != nil {
		log.Fatal(err)
	}
}
