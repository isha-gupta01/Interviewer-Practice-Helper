<h1>AI Interview Practice Assistant</h1>

<p>
This project is an AI-powered interview practice assistant designed to simulate realistic interview conversations. It adapts to different user behaviors, provides context-aware responses, and integrates the Gemini API for intelligent dialogue generation. The system enables users to experience various interaction patterns such as unclear requirements, efficient task-focused communication, and off-topic chatting, closely resembling real-world interview scenarios.
</p>

<p><strong>Developed by: Isha Gupta</strong></p>

<hr>

<h2>Project Overview</h2>

<p>
The goal of this project is to build a conversational interview assistant capable of:
</p>

<ul>
    <li>Understanding user intent and context</li>
    <li>Guiding users through interview-like conversations</li>
    <li>Handling different user behavior styles</li>
    <li>Maintaining conversational flow</li>
    <li>Providing structured, relevant responses</li>
</ul>

<p>
The system combines a React-based frontend with a Gemini API-driven backend service to deliver dynamic and adaptive interactions.
</p>

<hr>

<h2>Features</h2>

<ul>
    <li>Adaptive interview conversation flow</li>
    <li>Gemini API integration for response generation</li>
    <li>Multiple user behavior handling</li>
    <li>Session-based state management</li>
    <li>Interactive UI with real-time dialogue updates</li>
    <li>Setup and configuration for reusable chatbot structure</li>
</ul>

<hr>

<h2>Architecture</h2>

<p>
The project follows a modular architecture consisting of:
</p>

<ul>
    <li><strong>Frontend (Next.js + React)</strong>
        <ul>
            <li>App Router for routing</li>
            <li>Component-driven UI</li>
            <li>Stateful conversation management</li>
        </ul>
    </li>
    <li><strong>Service Layer</strong>
        <ul>
            <li>Gemini API communication</li>
            <li>Request formatting</li>
            <li>Response parsing</li>
        </ul>
    </li>
</ul>

<p><strong>Flow:</strong></p>

<ol>
    <li>User inputs a message</li>
    <li>Frontend sends the message to the Gemini service</li>
    <li>Gemini API generates a response</li>
    <li>Response is returned and displayed in the UI</li>
    <li>Conversation history is maintained for context</li>
</ol>

<hr>

<h2>Design Decisions and Reasoning</h2>

<ul>
    <li><strong>Next.js and React:</strong> Chosen for component modularity, reusability, and efficient UI rendering</li>
    <li><strong>Gemini API:</strong> Provides natural language understanding and generation without maintaining custom NLP models</li>
    <li><strong>Service abstraction:</strong> API calls are handled in a dedicated service to improve maintainability</li>
    <li><strong>Stateful conversation design:</strong> Allows context continuity across messages</li>
    <li><strong>Component separation:</strong> UI, logic, and API responsibilities are clearly divided</li>
</ul>

<hr>

<h2>Setup Instructions</h2>

<p><strong>Requirements:</strong></p>

<ul>
    <li>Node.js</li>
    <li>npm or yarn</li>
    <li>Gemini API Key</li>
</ul>

<p><strong>Installation:</strong></p>

<pre>
git clone &lt;repository-url&gt;
cd Interviewer-Practice-Helper-main
npm install
</pre>

<p><strong>Environment Setup:</strong></p>

<p>Create a <code>.env.local</code> file and include:</p>

<pre>
NEXT_PUBLIC_GEMINI_API_KEY=your_api_key
</pre>

<p><strong>Run the project:</strong></p>

<pre>
npm run dev
</pre>

<hr>

<h2>Usage</h2>

<p>
Once the application is running, users can:
</p>

<ul>
    <li>Start an interview session</li>
    <li>Communicate with the AI interviewer</li>
    <li>Receive adaptive feedback and questions</li>
</ul>

<hr>

<h2>User Testing Scenarios</h2>

<p>
The system was tested against various user interaction types to validate adaptability.
</p>

<h3>The Confused User</h3>
<p>User provides unclear input or expresses uncertainty.</p>
<p>The system responds by clarifying requirements and guiding the user with simple questions.</p>

<h3>The Efficient User</h3>
<p>User provides direct answers and expects fast progression.</p>
<p>The system shortens responses and moves forward quickly.</p>

<h3>The Chatty User</h3>
<p>User goes off-topic frequently.</p>
<p>The system acknowledges messages but redirects the conversation back to the interview.</p>

<h3>The Edge Case User</h3>
<p>User provides invalid inputs or requests beyond system capability.</p>
<p>The system informs the user of limitations and guides them back to supported interactions.</p>

<hr>

<h2>Folder Structure</h2>

<pre>
Interviewer-Practice-Helper-main
├── app
├── components
├── services
├── public
├── constants.ts
├── index.html
├── index.ts
└── App.tsx
   
</pre>

<hr>

<h2>Future Improvements</h2>

<ul>
    <li>Enhanced personality adaptation</li>
    <li>Scoring and feedback system</li>
    <li>User analytics</li>
    <li>Voice-based interaction</li>
</ul>

<hr>

<h2>Author</h2>

<p>Developed by Isha Gupta</p>
