"""
Icon Generator for Quiz Answer Helper Extension
Creates simple placeholder icons with gradient backgrounds
"""

from PIL import Image, ImageDraw, ImageFont
import os

def create_icon(size, output_path):
    """Create a simple gradient icon with a book/quiz symbol"""
    # Create image with gradient background
    img = Image.new('RGB', (size, size))
    draw = ImageDraw.Draw(img)
    
    # Create gradient background (purple to blue)
    for y in range(size):
        r = int(102 + (118 - 102) * y / size)
        g = int(126 + (75 - 126) * y / size)
        b = int(234 + (162 - 234) * y / size)
        draw.rectangle([(0, y), (size, y+1)], fill=(r, g, b))
    
    # Draw a simple "Q" or quiz symbol
    if size >= 32:
        # Draw a circle with Q
        center = size // 2
        radius = size // 3
        
        # Draw white circle
        draw.ellipse(
            [(center - radius, center - radius), 
             (center + radius, center + radius)],
            outline='white',
            width=max(2, size // 16)
        )
        
        # Try to add "Q" text
        try:
            font_size = size // 2
            # Try to use a default font
            try:
                font = ImageFont.truetype("arial.ttf", font_size)
            except:
                font = ImageFont.load_default()
            
            text = "Q"
            # Get text bounding box
            bbox = draw.textbbox((0, 0), text, font=font)
            text_width = bbox[2] - bbox[0]
            text_height = bbox[3] - bbox[1]
            
            # Center the text
            x = (size - text_width) // 2
            y = (size - text_height) // 2 - size // 16
            
            draw.text((x, y), text, fill='white', font=font)
        except:
            # If text fails, just use the circle
            pass
    else:
        # For small icons, just use a simple dot
        center = size // 2
        radius = size // 4
        draw.ellipse(
            [(center - radius, center - radius), 
             (center + radius, center + radius)],
            fill='white'
        )
    
    # Save the icon
    img.save(output_path, 'PNG')
    print(f"Created: {output_path}")

def main():
    # Create icons directory if it doesn't exist
    icons_dir = os.path.join(os.path.dirname(__file__), 'icons')
    os.makedirs(icons_dir, exist_ok=True)
    
    # Generate all required icon sizes
    sizes = [16, 32, 48, 128]
    
    for size in sizes:
        output_path = os.path.join(icons_dir, f'icon{size}.png')
        create_icon(size, output_path)
    
    print("\n✓ All icons created successfully!")
    print("Icons are located in the 'icons' folder")

if __name__ == "__main__":
    main()
