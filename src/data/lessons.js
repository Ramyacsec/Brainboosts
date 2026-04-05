export const topics = [
  {
    id: 'html',
    title: 'HTML',
    icon: '🌐',
    color: 'bg-orange-500',
    description: 'Learn the foundation of web development with HTML',
    lessons: [
      {
        id: 'html-basics',
        title: 'HTML Basics',
        content: `
# HTML Basics

HTML (HyperText Markup Language) is the standard markup language for creating web pages.

## What is HTML?

HTML describes the structure of web pages using markup. HTML elements are represented by tags.

## Basic HTML Structure

Every HTML document has a basic structure:
        `,
        code: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My First Web Page</title>
</head>
<body>
    <h1>Welcome to BrainBoost!</h1>
    <p>This is my first HTML page.</p>
    <a href="#">Click me!</a>
</body>
</html>`,
        language: 'html'
      },
      {
        id: 'html-elements',
        title: 'HTML Elements',
        content: `
# HTML Elements

HTML elements are the building blocks of HTML pages.

## Common HTML Elements

- **Headings**: \`<h1>\` to \`<h6>\`
- **Paragraphs**: \`<p>\`
- **Links**: \`<a>\`
- **Images**: \`<img>\`
- **Lists**: \`<ul>\`, \`<ol>\`, \`<li>\`
        `,
        code: `<h1>Main Heading</h1>
<h2>Sub Heading</h2>

<p>This is a paragraph with <strong>bold text</strong> and <em>italic text</em>.</p>

<ul>
    <li>First item</li>
    <li>Second item</li>
    <li>Third item</li>
</ul>

<img src="https://via.placeholder.com/300x200" alt="Placeholder image">

<a href="https://brainboost.dev" target="_blank">Visit BrainBoost</a>`,
        language: 'html'
      }
    ]
  },
  {
    id: 'css',
    title: 'CSS',
    icon: '🎨',
    color: 'bg-blue-500',
    description: 'Style your web pages with beautiful CSS',
    lessons: [
      {
        id: 'css-basics',
        title: 'CSS Basics',
        content: `
# CSS Basics

CSS (Cascading Style Sheets) is used to style and layout web pages.

## What is CSS?

CSS describes how HTML elements should be displayed on screen, in print, or in other media.

## CSS Syntax

CSS is made up of selectors and declarations:
        `,
        code: `/* CSS Selectors and Properties */
body {
    font-family: Arial, sans-serif;
    margin: 0;
    padding: 20px;
    background-color: #f0f9ff;
}

h1 {
    color: #0ea5e9;
    text-align: center;
    font-size: 2.5rem;
}

.container {
    max-width: 800px;
    margin: 0 auto;
    padding: 20px;
    background: white;
    border-radius: 10px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.button {
    background: linear-gradient(45deg, #0ea5e9, #38bdf8);
    color: white;
    padding: 12px 24px;
    border: none;
    border-radius: 6px;
    cursor: pointer;
    transition: transform 0.2s;
}

.button:hover {
    transform: translateY(-2px);
}`,
        language: 'css'
      }
    ]
  },
  {
    id: 'javascript',
    title: 'JavaScript',
    icon: '⚡',
    color: 'bg-yellow-500',
    description: 'Add interactivity with JavaScript',
    lessons: [
      {
        id: 'js-basics',
        title: 'JavaScript Basics',
        content: `
# JavaScript Basics

JavaScript is a programming language that enables interactive web pages.

## Variables and Data Types

JavaScript has several data types including strings, numbers, booleans, arrays, and objects.
        `,
        code: `// Variables and Data Types
let name = "BrainBoost";
const year = 2024;
let isLearning = true;

// Arrays
const topics = ["HTML", "CSS", "JavaScript", "React"];

// Objects
const student = {
    name: "Alex",
    age: 25,
    courses: ["Web Development", "Data Science"]
};

// Functions
function greetUser(userName) {
    return \`Welcome to BrainBoost, \${userName}!\`;
}

// Event Handling
document.addEventListener('DOMContentLoaded', function() {
    const button = document.querySelector('#myButton');
    button.addEventListener('click', function() {
        alert(greetUser('Developer'));
    });
});

// Modern JavaScript Features
const numbers = [1, 2, 3, 4, 5];
const doubled = numbers.map(num => num * 2);
console.log(doubled); // [2, 4, 6, 8, 10]`,
        language: 'javascript'
      }
    ]
  },
  {
    id: 'react',
    title: 'React',
    icon: '⚛️',
    color: 'bg-cyan-500',
    description: 'Build modern user interfaces with React',
    lessons: [
      {
        id: 'react-basics',
        title: 'React Basics',
        content: `
# React Basics

React is a JavaScript library for building user interfaces, especially for web applications.

## Components and JSX

React uses components to build UIs. Components can be written using JSX, which looks like HTML but is actually JavaScript.
        `,
        code: `import React, { useState } from 'react';

// Functional Component with Hooks
function Counter() {
    const [count, setCount] = useState(0);

    const increment = () => {
        setCount(count + 1);
    };

    const decrement = () => {
        setCount(count - 1);
    };

    return (
        <div className="counter">
            <h2>Counter: {count}</h2>
            <div className="buttons">
                <button onClick={increment} className="btn btn-primary">
                    +1
                </button>
                <button onClick={decrement} className="btn btn-secondary">
                    -1
                </button>
            </div>
        </div>
    );
}

// Main App Component
function App() {
    return (
        <div className="app">
            <h1>Welcome to React!</h1>
            <Counter />
        </div>
    );
}

export default App;`,
        language: 'javascript'
      }
    ]
  },
  {
    id: 'nodejs',
    title: 'Node.js',
    icon: '🟢',
    color: 'bg-green-500',
    description: 'Server-side JavaScript with Node.js',
    lessons: [
      {
        id: 'nodejs-basics',
        title: 'Node.js Basics',
        content: `
# Node.js Basics

Node.js is a JavaScript runtime built on Chrome's V8 JavaScript engine.

## Creating a Simple Server

Learn how to create a basic HTTP server with Node.js.
        `,
        code: `// Import required modules
const http = require('http');
const fs = require('fs');
const path = require('path');

// Create HTTP server
const server = http.createServer((req, res) => {
    // Set CORS headers
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Content-Type', 'application/json');

    // Handle different routes
    if (req.url === '/api/users' && req.method === 'GET') {
        const users = [
            { id: 1, name: 'John Doe', email: 'john@example.com' },
            { id: 2, name: 'Jane Smith', email: 'jane@example.com' }
        ];
        res.end(JSON.stringify(users));
    } else if (req.url === '/api/status') {
        res.end(JSON.stringify({ 
            status: 'OK', 
            timestamp: new Date().toISOString() 
        }));
    } else {
        res.statusCode = 404;
        res.end(JSON.stringify({ error: 'Not Found' }));
    }
});

// Start the server
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(\`Server running on port \${PORT}\`);
});`,
        language: 'javascript'
      }
    ]
  },
  {
    id: 'mongodb',
    title: 'MongoDB',
    icon: '🍃',
    color: 'bg-green-600',
    description: 'NoSQL database with MongoDB',
    lessons: [
      {
        id: 'mongodb-basics',
        title: 'MongoDB Basics',
        content: `
# MongoDB Basics

MongoDB is a source-available cross-platform document-oriented database program.

## Basic Operations

Learn the fundamental CRUD operations in MongoDB.
        `,
        code: `// MongoDB connection and basic operations
const { MongoClient } = require('mongodb');

// Connection URL
const url = 'mongodb://localhost:27017';
const client = new MongoClient(url);

// Database Name
const dbName = 'brainboost';

async function main() {
    // Connect to MongoDB
    await client.connect();
    console.log('Connected successfully to MongoDB');

    const db = client.db(dbName);
    const collection = db.collection('users');

    // Insert a document
    const insertResult = await collection.insertOne({
        name: 'Alice Johnson',
        email: 'alice@example.com',
        age: 28,
        courses: ['JavaScript', 'React', 'Node.js']
    });
    console.log('Inserted document:', insertResult);

    // Find documents
    const findResult = await collection.find({}).toArray();
    console.log('Found documents:', findResult);

    // Update a document
    const updateResult = await collection.updateOne(
        { name: 'Alice Johnson' },
        { $set: { age: 29 } }
    );
    console.log('Updated document:', updateResult);

    // Delete a document
    const deleteResult = await collection.deleteOne({
        name: 'Alice Johnson'
    });
    console.log('Deleted document:', deleteResult);

    // Close connection
    await client.close();
}

main().catch(console.error);`,
        language: 'javascript'
      }
    ]
  }
];

export const getTopic = (topicId) => {
  return topics.find(topic => topic.id === topicId);
};

export const getLesson = (topicId, lessonId) => {
  const topic = getTopic(topicId);
  return topic?.lessons.find(lesson => lesson.id === lessonId);
};