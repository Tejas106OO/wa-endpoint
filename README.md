# WA Endpoint

This project sends WhatsApp messages using OpenWA.

## How it works

Postman or website sends JSON to this API:

POST http://localhost:3001/send-wa

Then this API sends the message through OpenWA to WhatsApp.

## Requirements

Before running this project, make sure these are installed/running:

- Node.js
- npm
- OpenWA
- WhatsApp session connected in OpenWA dashboard

OpenWA API should run on:

http://localhost:2785

OpenWA dashboard should run on:

http://localhost:2886

## Install

Run this command:

npm install

## Setup .env

Create a `.env` file in the project folder.

Add this inside `.env`:

PORT=3001
OPENWA_URL=http://localhost:2785/api
SESSION_ID=your_openwa_session_id_here
OPENWA_API_KEY=your_openwa_api_key_here

## Run Server

Run:

npm start

Server will run on:

http://localhost:3001

## API Endpoint

POST http://localhost:3001/send-wa

## Headers

Content-Type: application/json

## Body JSON Format

{
  "number": "+918008439762",
  "msg": "Hello from my API"
}

## Notes

- OpenWA must be running before using this API.
- WhatsApp session must be connected.
- Use full number with country code.
- Do not upload `.env` to GitHub.