# Shameless Marketing

Build a polished, responsive website called Shameless Marketing. The premise is that I sell advertising placements on different parts of my own body to companies and individuals. This is a real commercial sponsorship concept, presented with humor, confidence, and an unconventional marketing identity.

PROJECT OBJECTIVE:
Create a visually striking advertising marketplace where visitors can explore my body, see available advertising placements, view current sponsors, and eventually purchase advertising campaigns.

BRANDING:
Use a bold, irreverent, clever, modern visual identity. The tone should be shameless, entrepreneurial, humorous, and professional enough that legitimate companies would consider sponsoring it. Avoid making the site look like a generic corporate SaaS template.

HOMEPAGE:
Create a strong hero section with the headline 'Your Brand Deserves Exposure. Mine Deserves Compensation.' Include a clear explanation of the concept, a call to explore advertising inventory, and current sponsorship highlights.

INTERACTIVE BODY MAP:
Build an interactive front-and-back human body illustration. Divide it into individually selectable advertising zones such as forehead, face, neck, chest, abdomen, upper back, lower back, left and right upper arms, forearms, hands, thighs, calves, and feet. Each zone should have an ID, name, example dimensions, placeholder price, and availability status. Selecting a zone should open a detail panel with its price, duration options, availability, and advertising specifications. Design the system so actual photographs can later be paired with the illustrated avatar and show corresponding advertising placements.

INVENTORY:
Show Available, Pending, Reserved, Active, and Expired states. Use clearly differentiated visual treatments. Do not allow overlapping exclusive bookings. Use sample data only and clearly treat it as demonstration content.

SALES:
Support two future purchasing models: fixed-price campaigns and time-limited auctions. Allow advertisers to select campaign duration. Do not implement live payments or real auctions yet; build the interfaces and clearly label them as prototypes.

SPONSORS:
Create current sponsor and previous sponsor sections with logo placeholders, campaign periods, and links to campaign features.

CAMPAIGN GALLERY:
Create a gallery for photographs and videos showing advertising placements in real-world situations.

ADMIN DASHBOARD:
Design a private-looking administrative dashboard with inventory management, booking management, advertiser applications, campaign management, revenue overview, and approval queues. Use mock data and do not expose administrative functionality publicly.

TECHNICAL DIRECTION:
Use a maintainable React/TypeScript architecture. Prefer reusable components, responsive layouts, accessible controls, and a clean separation between frontend and future backend services. Prepare for Supabase integration, Stripe and PayPal checkout, Microsoft Outlook Calendar integration, and a future local AI agent system. Do not embed payment secrets or API keys in frontend code.

IMPORTANT:
This is the first design prototype. Prioritize the visual experience, interactive body map, advertising inventory, and mobile responsiveness. Do not build a fake functioning payment system. Use clearly labeled mock data and make the application easy to extend later.

Before implementing, present the proposed design and architecture. Then build the initial prototype in manageable stages.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://shameless-marketing.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/49d483a2-42c2-4a21-965f-9179c71f3929).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
