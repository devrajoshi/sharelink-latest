# LinkShare - Frontend

A modern, responsive link sharing platform built with React, TypeScript, and Material-UI.

## Features

### 🔐 Authentication
- User registration and login
- Protected routes
- JWT token-based authentication
- Responsive login/register forms

### 📁 Folder Management
- Create nested folders for organizing links
- Hierarchical folder structure
- Visual folder tree with expand/collapse
- Folder context menus (edit, delete, create subfolder)

### 🔗 Link Management
- Add links with automatic title extraction
- Custom descriptions and tags
- Link previews
- Search functionality across all links
- Responsive link cards with metadata

### 🎨 User Interface
- Modern Material-UI design
- Responsive layout that works on all devices
- Dark/light theme support
- Intuitive sidebar navigation
- Beautiful animations and transitions

### 📊 Dashboard
- Overview statistics
- Quick access to recent links
- Search and filter capabilities
- Empty state handling

## Tech Stack

- **React 19** - Latest React with concurrent features
- **TypeScript** - Type-safe development
- **Material-UI v7** - Modern component library
- **MobX** - Reactive state management
- **React Router v6** - Client-side routing
- **SCSS** - Advanced styling with variables and mixins
- **Axios** - HTTP client for API communication

## Project Structure

```
src/
├── app/
│   └── config/
│       └── theme.ts          # Material-UI theme configuration
├── components/
│   ├── Auth/                 # Authentication components
│   ├── common/               # Shared components (Navbar, etc.)
│   ├── Folder/               # Folder management components
│   ├── layout/               # Layout components (Dashboard, etc.)
│   └── link/                 # Link management components
├── hooks/                    # Custom React hooks
├── providers/                # Context providers
├── services/                 # API service layer
├── stores/                   # MobX stores for state management
├── styles/                   # Global styles and SCSS utilities
├── types/                    # TypeScript type definitions
└── utils/                    # Utility functions
```

## Key Components

### Authentication
- `Login.tsx` - User login form
- `Register.tsx` - User registration form
- `AuthStore.ts` - Authentication state management

### Layout
- `MainLayout.tsx` - Main application layout
- `Navbar.tsx` - Top navigation bar
- `Sidebar.tsx` - Collapsible sidebar with folder tree
- `Dashboard.tsx` - Main dashboard with statistics and links

### Folder Management
- `FolderTree.tsx` - Hierarchical folder display
- `FolderItem.tsx` - Individual folder component
- `CreateFolderModal.tsx` - Modal for creating new folders

### Link Management
- `LinkCard.tsx` - Individual link display card
- `AddLinkModal.tsx` - Modal for adding new links

## State Management

The application uses MobX for reactive state management with the following stores:

- **AuthStore** - User authentication state
- **FolderStore** - Folder data and operations
- **LinkStore** - Link data and operations
- **UIStore** - UI state (sidebar, theme, etc.)

## Styling

The application uses SCSS with:
- CSS variables for consistent theming
- Mixins for common patterns
- Responsive design utilities
- Material-UI component customization

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm start
   ```

3. Build for production:
   ```bash
   npm run build
   ```

## API Integration

The frontend is designed to work with a backend API. The expected endpoints are:

- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `GET /api/folders` - Get user folders
- `POST /api/folders` - Create folder
- `GET /api/links/folder/:id` - Get links by folder
- `POST /api/links` - Create link

## Features in Development

- Link editing functionality
- Folder editing and deletion
- Link sharing capabilities
- Advanced search and filtering
- Import/export functionality
- Browser extension integration

## Contributing

This is a complete, production-ready frontend for a link sharing platform. The code follows modern React patterns and is fully typed with TypeScript.
