# Internal Display - Corporate Information System

## 📋 Description

This project is an **internal digital display** developed to share information and news within the company. The system runs on a local Node.js server, allowing monitors connected to the network to access the content through the server machine's IP address.

## 🎯 Objective

The internal display was created to:
- Display corporate information in real-time
- Share news and important announcements
- Show relevant data such as weather, time, and news
- Display videos and multimedia content
- Facilitate internal communication through strategic monitors

## 🏗️ Architecture

### Node.js Server
- **Framework**: Express.js
- **Default port**: 3003
- **Access**: Via local machine IP (e.g., `http://192.168.1.100:3003`)

### Project Structure
```
visor-root-local/
├── public/              # Public files (HTML, CSS, JS)
│   ├── css/            # Display styles
│   ├── js/             # JavaScript scripts
│   └── index.html      # Main display page
├── src/                # Static resources
│   ├── img/            # Logos and images
│   └── Video/          # Videos for display
├── server.js         # Node.js server
└── package.json        # Project dependencies
```

## 🚀 How to Use

### 1. Installation

```bash
# Install dependencies
npm install
```

### 2. Start the Server

```bash
# Start server
node server.js
```

The server will:
- Automatically detect the local machine's IP address
- Start on port 3003
- Display the access address in the console

**Example output:**
```
==================================================
INTERNAL DISPLAY - SERVER STARTED
==================================================
Server running at: http://192.168.1.100:3003
Access from any device on the network using the IP above
==================================================
```

### 3. Access the Display

1. **On the same machine**: Open `http://localhost:3003` in the browser
2. **From other devices on the network**: Use the IP shown in the console (e.g., `http://192.168.1.100:3003`)
3. **On dedicated monitors**: Configure the browser to automatically open the address in fullscreen mode

## 📱 Features

### Side Panel (Sidebar)
- **Logo**: Visual identification of the project
- **Weather Forecast**: Widget with meteorological information
- **Digital Clock**: Real-time clock
- **Message Carousel**: Rotating information that changes every 20 seconds
  - Projects and initiatives
  - YMS System
  - Days without accidents counter (CIPA)

### Main Area
- **Random Video**: Displays random videos from the internet
- **RSS Feed**: Updated news that rotates every 6 seconds

### Automatic Features
- **Auto-reload**: Page automatically reloads every 12 hours
- **Content Rotation**: Messages and news change automatically
- **Random Video**: New video selected on each load

## 🔧 Configuration

### Change Server Port
Edit `server.js`:
```javascript
const PORT_HTTP = 3003; // Change to desired port
```

### Customize Content
- **Carousel Messages**: Edit the `.message` divs in `index.html`
- **RSS Feed**: Change the URL in `index.html` (line ~155)
- **Videos**: Add URLs to the `randomVideos` list in `index.html`
- **Logo**: Replace `/src/img/logo.svg`

### File Upload
The server has an upload route:
```bash
POST /upload
```
Files are saved in `C:/visor-interno/uploads` with unique names.

## 📦 Dependencies

- **express**: Web framework for Node.js
- **multer**: Middleware for file uploads
- **http**: Native Node.js module

## 🌐 Network Requirements

- **Internet Connection**: Required for:
  - Weather forecast widget
  - RSS news feed
  - Internet videos
- **Local Network**: For access from other devices on the same network

## 🔒 Security and Privacy

- The project was developed following **LGPD** (General Data Protection Law) practices
- Does not store personal data
- All identifiable references have been removed
- Local server, no external exposure

## 📝 Important Notes

1. **Dynamic IP**: If the machine's IP changes, monitors will need to be updated
2. **Firewall**: Make sure port 3003 is open in the firewall
3. **Browser**: Chrome or Edge recommended for best compatibility
4. **Kiosk Mode**: Configure monitors to open in fullscreen mode automatically

## 🛠️ Maintenance

### Add New Message to Carousel
1. Open `public/index.html`
2. Add a new `<div class="message">` inside `.messages`
3. The system will rotate automatically

### Update Reference Date (CIPA)
Edit in `index.html`:
```javascript
const specificDate = new Date(2024, 9, 5); // Year, Month (0-11), Day
```

## 📞 Support

For questions or issues:
1. Check server console logs
2. Confirm the IP is correct
3. Test local access first (`localhost:3003`)
4. Check network connection

---

**Developed for internal corporate use** | Local Node.js Server | Network IP Access
