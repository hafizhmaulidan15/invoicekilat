# InvoiceKilat — README

![InvoiceKilat](https://img.shields.io/badge/Status-MVP%20Complete-success)
![Next.js](https://img.shields.io/badge/Next.js-16-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL-green)

> Aplikasi web untuk membuat, mengelola, dan membagikan invoice secara cepat dan mudah.

## ✨ Features

- 🔐 **Authentication** - Secure user registration and login
- 📝 **Invoice Management** - Create, view, edit, and delete invoices
- 🧮 **Auto Calculation** - Real-time subtotal, discount, tax, and total
- 🔗 **Public Sharing** - Share invoices via public link (no login required)
- 📄 **PDF Export** - Print or download invoices as PDF
- 📱 **Responsive** - Works on desktop, tablet, and mobile

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- npm or yarn
- Supabase account

### Installation

1. **Clone repository**
   ```bash
   git clone https://github.com/yourusername/invoicekilat.git
   cd invoicekilat
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Setup environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Edit `.env.local`:
   ```
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. **Setup Supabase**
   - Create project at [supabase.com](https://supabase.com)
   - Run SQL from `supabase/schema.sql` in SQL Editor
   - Copy URL and anon key to `.env.local`

5. **Run development server**
   ```bash
   npm run dev
   ```

6. **Open browser**
   ```
   http://localhost:3000
   ```

## 📖 Documentation

- **[Project Documentation](./PROJECT_DOCUMENTATION.md)** - Complete technical documentation
- **[Supabase Setup Guide](./SUPABASE_SETUP.md)** - Step-by-step database setup
- **[Walkthrough](./walkthrough.md)** - Development journey and test results

## 🏗️ Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **UI Components:** Shadcn UI
- **Database:** Supabase (PostgreSQL)
- **Authentication:** Supabase Auth
- **Deployment:** Vercel

## 📁 Project Structure

```
invoicekilat/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── (auth)/            # Auth pages (login, register)
│   │   ├── dashboard/         # Dashboard page
│   │   ├── invoice/           # Invoice pages (new, [id])
│   │   └── view/              # Public invoice view
│   ├── components/            # React components
│   │   ├── auth/             # Auth components
│   │   ├── invoice/          # Invoice components
│   │   └── ui/               # Shadcn UI components
│   ├── actions/              # Server actions
│   │   ├── invoice.ts        # Invoice CRUD
│   │   └── item.ts           # Item CRUD
│   ├── lib/                  # Utilities
│   │   ├── calc.ts           # Calculation logic
│   │   ├── auth.ts           # Auth helpers
│   │   ├── supabase/         # Supabase clients
│   │   └── types/            # TypeScript types
│   └── middleware.ts         # Auth middleware
├── supabase/
│   ├── schema.sql            # Database schema
│   └── test-insert.sql       # Test data
└── scripts/
    └── test-supabase.ts      # Connection test
```

## 🧪 Testing

```bash
# Test Supabase connection
npm run test:supabase

# Run development server
npm run dev

# Build for production
npm run build
```

## 📝 Usage

### Create Invoice

1. Register/Login
2. Click "Buat Invoice Baru"
3. Fill invoice details
4. Add items
5. Set discount and tax
6. Save invoice

### Share Invoice

1. Go to Dashboard
2. Click invoice number
3. Copy public link: `/view/[id]`
4. Share with client

### Export PDF

1. Open public invoice view
2. Click "Print / Save as PDF"
3. Or click "Download PDF"

## 🔒 Security

- **Row Level Security (RLS)** - Users can only access their own invoices
- **Protected Routes** - Dashboard and invoice pages require authentication
- **Public Access** - Only `/view/[id]` is publicly accessible
- **Secure Auth** - Powered by Supabase Auth

## 🐛 Known Issues

- Multi-item button sometimes needs double-click (UX issue, functionality works)
- Discount display sync issue (backend calculation correct)

## 🗺️ Roadmap

### Phase 2 (Next)
- [ ] UI/UX improvements
- [ ] Invoice templates
- [ ] Status updates
- [ ] Search & filter

### Phase 3 (Future)
- [ ] Email sending
- [ ] Payment tracking
- [ ] Multi-currency
- [ ] Recurring invoices

## 🤝 Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👤 Author

**Your Name**
- GitHub: [@yourusername](https://github.com/yourusername)

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/)
- [Supabase](https://supabase.com/)
- [Shadcn UI](https://ui.shadcn.com/)
- [Tailwind CSS](https://tailwindcss.com/)

---

**Made with ❤️ using Next.js and Supabase**
