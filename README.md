# ♻️ ReuseHub
### AI-Powered B2B Marketplace for Circular Economy and Waste Reuse

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![Node.js](https://img.shields.io/badge/Node.js-Express-339933?logo=node.js)
![MongoDB](https://img.shields.io/badge/Database-MongoDB-47A248?logo=mongodb)
![Vercel](https://img.shields.io/badge/Frontend-Vercel-black?logo=vercel)
![Render](https://img.shields.io/badge/Backend-Render-46E3B7?logo=render)
![License](https://img.shields.io/badge/License-ISC-blue)

## 🌍 About ReuseHub

ReuseHub is an AI-powered web platform that facilitates the exchange of reusable industrial and commercial waste between businesses. It connects suppliers who have recyclable or reusable materials with buyers, including recycling companies and manufacturing units, that can utilize these materials as secondary raw resources.

The platform supports a circular economy by making waste materials easier to discover, evaluate, and reuse instead of sending them to landfills.

Built using the MERN stack and a custom LangGraph multi-agent workflow, ReuseHub provides intelligent waste analysis, buyer matching, pricing recommendations, and sustainability insights. It also enables suppliers to generate sustainability certificates for successful recycling transactions.

---

## 🚀 Live Application

**Frontend:**  
https://reuse-hub-neon.vercel.app

**Backend API:**  
https://reusehub-nfqo.onrender.com

---

## ✨ Key Features

### 👤 Authentication and User Management

- Secure account registration and login
- Google Sign-In integration
- JWT-based authentication
- Password hashing using bcrypt
- Email-based password recovery
- Role-based access control
- User profile management

### 🏭 Supplier Module

- Create and manage waste-material listings
- Submit material descriptions and quantity details
- Get AI-assisted waste analysis
- Receive recommended pricing
- View sustainability scores and carbon savings
- Access supplier dashboard analytics
- Generate and download sustainability certificates in PDF format

### 🛒 Buyer Module

- Submit requirements for raw materials
- Explore available waste listings
- Search materials based on requirements
- Filter listings by category and location
- Discover relevant suppliers
- View AI-generated buyer matching recommendations

### 🤖 AI-Powered Capabilities

- Automated listing validation
- Waste category and quality assessment
- Recyclability evaluation
- Intelligent supplier-buyer matching
- Buyer ranking based on matching criteria
- Smart price recommendations
- Carbon emission savings estimation
- Landfill reduction analysis
- Sustainability insights
- AI-generated recommendation explanations

### 📊 Dashboard and Analytics

- Monthly waste activity reports
- Category-based data visualization
- Total waste recycled
- Estimated CO₂ savings
- Active listing statistics
- Successful matching statistics
- Public sustainability information

### 📧 Additional Functionalities

- Contact form integration
- Email notifications
- QR-verifiable sustainability certificates
- Responsive user interface
- Animated interface elements
- Administrative dashboard

---

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React 19, Vite, Tailwind CSS v4 |
| UI and Animations | Framer Motion, Lucide React |
| Data Visualization | Recharts |
| HTTP Requests | Axios |
| Document Generation | jsPDF, html-to-image, react-to-print |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Authentication | JWT, bcryptjs, Passport.js, Google OAuth |
| Email Services | Nodemailer |
| AI Integration | LangChain, LangGraph |
| Frontend Hosting | Vercel |
| Backend Hosting | Render |

---

## 🧠 LangGraph Multi-Agent Architecture

ReuseHub uses a custom **LangGraph StateGraph** to process waste listings and generate relevant buyer recommendations.

The workflow consists of seven specialized agents, each responsible for a particular stage of the evaluation process.

### 1. Listing Validator

Checks submitted listing information before further processing.

- Verifies mandatory listing fields
- Identifies duplicate listings
- Checks quantity ranges
- Flags potentially unrealistic pricing

### 2. Waste Analysis Agent

Evaluates the characteristics and potential usability of the submitted waste material.

- Identifies the waste category
- Evaluates recyclability
- Generates a waste quality score
- Assigns a sustainability rating

### 3. Buyer Matcher

Identifies buyers whose material requirements align with available waste listings.

- Retrieves relevant buyer demands
- Compares material categories
- Evaluates quantity compatibility
- Supports a quantity flexibility of ±100 kg

### 4. Buyer Ranking Agent

Prioritizes potential buyers using multiple matching parameters.

- Material category compatibility
- Quantity similarity
- Historical matching success
- Sustainability preferences

### 5. Price Recommendation Agent

Provides pricing guidance based on available market and listing information.

- Suggested price per kilogram
- Bulk purchase discounts
- Market demand analysis
- Historical pricing information

### 6. Sustainability Agent

Estimates the environmental benefits associated with reusing waste materials.

- Carbon emissions saved
- Landfill waste reduction
- Environmental impact score

### 7. Recommendation Agent

Combines the results generated by the preceding agents to produce the final recommendation.

- AI-generated recommendations
- Buyer match scores
- Sustainability metrics
- Explanation of recommendation results

### AI Workflow

```text
Supplier Submits Waste Listing
             |
             v
      Listing Validation
             |
             v
        Waste Analysis
             |
             v
        Buyer Matching
             |
             v
        Buyer Ranking
             |
             v
     Price Recommendation
             |
             v
   Sustainability Assessment
             |
             v
    Final AI Recommendation
```

---

## 📁 Project Structure

```text
ReuseHub/
|
├── backend/
│   ├── config/
│   │   ├── db.js
│   │   └── passport.js
│   │
│   ├── controllers/
│   │   ├── adminController.js
│   │   ├── aiController.js
│   │   ├── analyticsController.js
│   │   ├── authController.js
│   │   ├── certificateController.js
│   │   ├── contactController.js
│   │   ├── demandController.js
│   │   ├── listingController.js
│   │   └── matchController.js
│   │
│   ├── langgraph/
│   │   ├── graph.js
│   │   ├── state.js
│   │   ├── utils.js
│   │   └── nodes/
│   │       ├── BuyerMatcher.js
│   │       ├── BuyerRanking.js
│   │       ├── ListingValidator.js
│   │       ├── PriceRecommendation.js
│   │       ├── RecommendationAgent.js
│   │       ├── SustainabilityAgent.js
│   │       └── WasteAnalysis.js
│   │
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── package.json
│   ├── vite.config.js
│   └── vercel.json
│
└── README.md
```

---

## ⚙️ Installation and Setup

### Prerequisites

Make sure the following are installed:

- Node.js
- npm
- MongoDB account or connection string
- Google OAuth credentials (if using Google Sign-In)

### 1. Clone the Repository

```bash
git clone https://github.com/Mahi-Kansara-19/ReuseHub.git

cd ReuseHub
```

### 2. Install Backend Dependencies

```bash
cd backend

npm install
```

### 3. Install Frontend Dependencies

```bash
cd ../frontend

npm install
```

---

## 🔐 Environment Variables

Create a `.env` file inside the backend directory.

### Backend Configuration

```env
PORT=5000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret

EMAIL_USER=your_email

EMAIL_PASS=your_email_password

GOOGLE_CLIENT_ID=your_google_client_id

GOOGLE_CLIENT_SECRET=your_google_client_secret

FRONTEND_URL=http://localhost:5173
```

Create another `.env` file inside the frontend directory.

### Frontend Configuration

```env
VITE_API_URL=http://localhost:5000/api

VITE_GOOGLE_CLIENT_ID=your_google_client_id
```

Replace the placeholder values with your actual credentials. Do not upload secret credentials to GitHub.

---

## ▶️ Running the Application

### Start the Backend

Open a terminal:

```bash
cd backend

npm run dev
```

Backend URL:

```text
http://localhost:5000
```

### Start the Frontend

Open another terminal:

```bash
cd frontend

npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

---

## 🔌 API Endpoints

The backend provides REST APIs for authentication, waste listings, buyer demands, AI processing, analytics, certificates, and contact requests.

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Authenticate user |
| POST | `/api/auth/google` | Google Sign-In |
| GET | `/api/auth/profile` | Retrieve user profile |
| PUT | `/api/auth/profile` | Update profile |
| PUT | `/api/auth/change-password` | Change password |

### Waste Listings

| Method | Endpoint |
|---|---|
| GET | `/api/listings` |
| POST | `/api/listings` |
| PUT | `/api/listings/:id` |
| DELETE | `/api/listings/:id` |

### Buyer Demands

| Method | Endpoint |
|---|---|
| GET | `/api/demands` |
| POST | `/api/demands` |
| PUT | `/api/demands/:id` |
| DELETE | `/api/demands/:id` |

### AI Services

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/ai/analyze/:listingId` | Analyze a waste listing |
| GET | `/api/ai/recommendation/:listingId` | Retrieve AI recommendations |
| POST | `/api/ai/share-contact` | Share contact information |

### Analytics

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/analytics` | Retrieve dashboard analytics |
| GET | `/api/analytics/public` | Retrieve public statistics |

### Certificates

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/certificates` | Retrieve certificates |
| POST | `/api/certificates/generate` | Generate sustainability certificate |

### Contact

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/contact` | Submit a contact request |

---

## 👥 User Roles

### Supplier

Suppliers can:

- Register and log in
- Publish, edit, and delete waste listings
- Access AI-generated analysis
- Review buyer recommendations
- Generate sustainability certificates
- Monitor dashboard statistics

### Buyer

Buyers can:

- Register and log in
- Browse available waste materials
- Submit material requirements
- Search and filter listings
- View AI-ranked matches
- Contact suppliers

### Administrator

Administrators can:

- View platform statistics
- Monitor waste listings
- Manage registered users
- Access administrative dashboards
- Review marketplace activity

---

## 🌱 Sustainability Metrics

ReuseHub provides environmental impact information related to waste reuse and recycling.

The tracked metrics include:

- Carbon emissions saved
- Total waste recycled
- Estimated landfill reduction
- Sustainability score
- Overall environmental impact

These insights help communicate the environmental value of reusing available materials.

---

## 🏆 Sustainability Certificates

For successful recycling transactions, suppliers can generate sustainability certificates containing:

- Business information
- Waste-material details
- Estimated carbon savings
- Sustainability score
- QR code verification
- Downloadable and printable PDF format

---

## 🌐 Deployment

ReuseHub is deployed using the following services:

| Component | Platform |
|---|---|
| Frontend | Vercel |
| Backend | Render |
| Database | MongoDB Atlas |

**Live Frontend:**  
https://reuse-hub-neon.vercel.app

**Backend API:**  
https://reusehub-nfqo.onrender.com

For production deployment, configure the required environment variables in the hosting dashboards and update the Google Cloud Console origins and redirect URI to match the deployed application.

---

## 🚀 Future Enhancements

Potential improvements for future versions include:

- AI-powered conversational assistant
- Real-time buyer-supplier communication
- Instant notifications
- Online payment integration
- Waste collection scheduling
- AI-based demand forecasting
- Dedicated mobile application
- Barcode and QR-based waste tracking
- Carbon credit marketplace
- Multi-language support

---

## 🤝 Contributing

Contributions and suggestions are welcome.

1. Fork the repository.
2. Create a separate feature branch.

```bash
git checkout -b feature/your-feature
```

3. Commit your changes.

```bash
git commit -m "Describe your changes"
```

4. Push your branch.

```bash
git push origin feature/your-feature
```

5. Submit a Pull Request describing your updates.

---

## 📸 Screenshots

Application screenshots can be added to a `screenshots/` directory.

Suggested screenshots:

```text
screenshots/
|
├── Home.png
├── Dashboard.png
├── Marketplace.png
├── Login.png
├── AI-Recommendation.png
└── Certificate.png
```

To display a screenshot:

```markdown
![Marketplace](screenshots/Marketplace.png)
```

---

## 📄 License

This project is licensed under the **ISC License**.

Refer to the `LICENSE` file for the applicable terms and conditions.

---

## 🤝 Project Information

ReuseHub was developed as a collaborative software project. This README describes the platform's objectives, features, architecture, technology stack, and setup instructions.

Individual development contributions should be attributed separately and accurately.

---

## 💚 Building a More Circular Economy

ReuseHub aims to make industrial and commercial waste a valuable resource by connecting businesses that generate reusable materials with those that can put them to productive use.

By bringing together AI-assisted material evaluation, intelligent matching, and sustainability reporting, the platform supports more efficient resource utilization and a reduced environmental footprint.

**Turning waste into opportunity, one connection at a time.** ♻️
