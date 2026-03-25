# API Endpoint: Team Activity Feed

## Overview

We need an endpoint that returns a team's recent activity. The frontend team needs this for the dashboard.

## Requirements

- Endpoint should return recent activity for a team
- Support pagination
- Include different activity types
- Should be "fast enough" for the dashboard
- Only authorized users should access it

## Activity Types

Activities can include:
- Code commits
- PR reviews
- Deployment events
- Comment threads
- Status updates

## Notes from Stakeholder Meeting

- "We might want to filter by activity type later"
- "Some activities have associated files, some don't"
- "The dashboard refreshes every 30 seconds"
- "We should probably cache this"
- "Users should only see activity for teams they belong to"

## Open Questions (for the interview pattern)

This document is deliberately vague on several points:
- What fields should each activity type include?
- How far back should "recent" go? Last 24 hours? Last 7 days? Configurable?
- Should the endpoint support real-time updates (WebSocket) or just polling?
- What does "fast enough" mean in milliseconds?
- How should cross-team activities (e.g., a PR involving two teams) be handled?
- Should the response include user avatars/details or just IDs?
- What is the expected volume of activities per team per day?
