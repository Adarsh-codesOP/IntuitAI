# Quiz Answer Helper - Chrome Extension

A Chrome extension that helps you quickly get answers to quiz questions, aptitude tests, and other assessments. Supports both text and image inputs.

## Features

- **Text Input**: Copy and paste questions directly
- **Image Input**: Drag & drop or upload images of questions
- **Quick Answers**: Get direct answers without lengthy explanations
- **Clean Interface**: Simple and intuitive design
- **Secure**: API key stored locally in your browser

## Installation

1. **Get OpenAI API Key**
   - Go to [OpenAI Platform](https://platform.openai.com/)
   - Sign up or log in
   - Navigate to API keys section
   - Create a new API key and copy it

2. **Install Extension**
   - Download or clone this repository
   - Open Chrome and go to `chrome://extensions/`
   - Enable "Developer mode" (toggle in top right)
   - Click "Load unpacked"
   - Select the `apti-ext` folder
   - The extension icon will appear in your toolbar

3. **Configure API Key**
   - Click the extension icon
   - Click the settings button (⚙️)
   - Paste your OpenAI API key
   - Click "Save"

## Usage

### Text Questions
1. Click the extension icon
2. Make sure "Text Input" tab is selected
3. Paste your question in the text area
4. Click "Get Answer"
5. The answer will appear below

### Image Questions
1. Click the extension icon
2. Switch to "Image Input" tab
3. Either:
   - Drag and drop an image containing the question
   - Click "Choose File" to select an image
4. Click "Get Answer"
5. The answer will appear below

## Icons

The extension requires icon files. Create or add your own icons in the `icons` folder:
- `icon16.png` (16x16 pixels)
- `icon32.png` (32x32 pixels)
- `icon48.png` (48x48 pixels)
- `icon128.png` (128x128 pixels)

You can use online tools like [Favicon.io](https://favicon.io/) or [Canva](https://www.canva.com/) to create icons.

### Quick Icon Generation
You can use this simple method to create placeholder icons:
1. Visit [Placeholder.com](https://placeholder.com/)
2. Download these sizes:
   - https://via.placeholder.com/16
   - https://via.placeholder.com/32
   - https://via.placeholder.com/48
   - https://via.placeholder.com/128
3. Save them as icon16.png, icon32.png, icon48.png, and icon128.png in the `icons` folder

## Files Structure

```
apti-ext/
├── manifest.json       # Extension configuration
├── popup.html         # Main popup interface
├── popup.js           # Logic and API integration
├── styles.css         # Styling
├── icons/            # Icon files (you need to add these)
│   ├── icon16.png
│   ├── icon32.png
│   ├── icon48.png
│   └── icon128.png
└── README.md         # This file
```

## Technologies Used

- HTML/CSS/JavaScript
- OpenAI GPT-4 API
- Chrome Extension Manifest V3

## Privacy & Security

- Your API key is stored locally in Chrome's storage
- No data is sent to any server except OpenAI's API
- Questions and answers are not logged or stored

## Cost Considerations

This extension uses OpenAI's API which has usage costs:
- Text questions use GPT-4o-mini (cheaper)
- Image questions use GPT-4o (for vision capabilities)

Check [OpenAI's pricing page](https://openai.com/pricing) for current rates.

## Limitations

- Requires internet connection
- Requires valid OpenAI API key with available credits
- Answer accuracy depends on question clarity and AI capabilities
- Image quality affects recognition accuracy

## Troubleshooting

**Extension not loading?**
- Make sure all files are in the correct folder
- Check that manifest.json is valid
- Ensure icons folder exists (even if empty initially)

**Not getting answers?**
- Check that your API key is correctly configured
- Verify you have OpenAI API credits available
- Check your internet connection
- Look for error messages in the extension popup

**Image not working?**
- Ensure the image is clear and readable
- Try a different image format (PNG, JPG)
- Make sure the image file isn't too large

## Disclaimer

This tool is for educational purposes. Please use responsibly and in accordance with your institution's policies on academic integrity.

## License

MIT License - Feel free to modify and use as needed.
