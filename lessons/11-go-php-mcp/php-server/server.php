<?php

declare(strict_types=1);

require __DIR__ . '/vendor/autoload.php';

use Mcp\Capability\Attribute\McpTool;
use Mcp\Server;
use Mcp\Server\Transport\StdioTransport;

final class LearningTools
{
    /** Add two numbers. */
    #[McpTool]
    public function add(float $a, float $b): array
    {
        return ['result' => $a + $b];
    }

    /** Create a greeting. */
    #[McpTool]
    public function greet(string $name): array
    {
        if ($name === '') {
            throw new InvalidArgumentException('name must not be empty');
        }

        return ['message' => "Hello, {$name}!"];
    }
}

Server::builder()
    ->setServerInfo('php-learning-server', '1.0.0')
    ->setDiscovery(__DIR__, ['.'], excludeDirs: ['vendor'])
    ->build()
    ->run(new StdioTransport());
