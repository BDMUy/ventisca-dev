import os
import numpy as np
from PIL import Image
import scipy.ndimage as ndi

ROOT_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
LOGOS_SRC = os.path.join(ROOT_DIR, 'assets', 'demo-logos')
OUTPUT_DIR = os.path.join(ROOT_DIR, 'public', 'images', 'demos')

os.makedirs(OUTPUT_DIR, exist_ok=True)

def remove_background(im_rgb, is_tooth=False, threshold=245):
    """
    Intelligently extracts transparency from white background.
    Preserves enclosed white graphic elements while making external background
    and letter counters transparent.
    """
    arr = np.array(im_rgb, dtype=float)
    h, w, _ = arr.shape
    
    # Identify near-white pixels
    is_white = (arr[:, :, 0] >= threshold) & (arr[:, :, 1] >= threshold) & (arr[:, :, 2] >= threshold)
    
    # If tooth, bridge the top gap in the tooth crown so the enamel remains intact
    if is_tooth:
        # The tooth is in the left third: x in [150, 580], y in [170, 260]
        # Dark contour mask
        is_dark = (arr[:, :, 0] < 180) | (arr[:, :, 1] < 180)
        # Dilate the top contour locally to close the notch
        local_dark = is_dark.copy()
        notch_y1, notch_y2 = 175, 235
        notch_x1, notch_x2 = 280, 420
        # Draw a small barrier across the top dip to prevent flood fill from entering the tooth
        is_dark_closed = is_dark.copy()
        is_dark_closed[notch_y1:notch_y2, notch_x1:notch_x2] = ndi.binary_dilation(
            is_dark[notch_y1:notch_y2, notch_x1:notch_x2], iterations=8
        )
        is_white_for_flood = is_white & ~is_dark_closed
    else:
        is_white_for_flood = is_white.copy()
        
    # Seed from the perimeter
    border_mask = np.zeros_like(is_white_for_flood)
    border_mask[0, :] = border_mask[-1, :] = border_mask[:, 0] = border_mask[:, -1] = True
    
    labeled, num_features = ndi.label(is_white_for_flood)
    border_labels = set(labeled[border_mask])
    border_labels.discard(0)
    
    # External background mask
    ext_bg = np.isin(labeled, list(border_labels))
    
    # Also find letter counters (enclosed white loops in text) that should be transparent
    # Small enclosed white features (e.g. < 5000 px in text regions) are letter counters
    enclosed_labels = set(range(1, num_features + 1)) - border_labels
    letter_counters = np.zeros_like(ext_bg)
    for el in enclosed_labels:
        sz = np.sum(labeled == el)
        # If small and in text area or between lines
        if sz < 15000:
            y_idx, x_idx = np.where(labeled == el)
            # Check if surrounded by dark text pixels
            letter_counters[labeled == el] = True
            
    # Combine bg to make transparent
    total_transparent_mask = ext_bg | letter_counters
    
    # Smooth alpha calculation on boundary
    # Calculate distance to foreground for soft anti-aliased edge
    diff_from_white = 255.0 - np.min(arr, axis=2)
    # Base alpha
    alpha = np.clip(diff_from_white / 25.0, 0.0, 1.0)
    # Outside background is strictly 0
    alpha[total_transparent_mask & (diff_from_white < 15)] = 0.0
    # Inside preserved areas is 1.0
    alpha[~total_transparent_mask & is_white] = 1.0
    
    # Unpremultiply color for smooth edges without white fringes
    fg = np.zeros_like(arr)
    safe_a = np.maximum(alpha[:, :, None], 0.01)
    fg = np.clip((arr - 255.0 * (1.0 - safe_a)) / safe_a, 0.0, 255.0)
    # Where alpha is full, keep original
    fg[alpha > 0.95] = arr[alpha > 0.95]
    
    rgba = np.dstack([fg, alpha * 255.0]).astype(np.uint8)
    return rgba

def crop_to_content(rgba_arr, padding=20):
    """Crops transparent image to visible bounding box with uniform padding."""
    alpha = rgba_arr[:, :, 3]
    y_idx, x_idx = np.where(alpha > 10)
    if len(y_idx) == 0:
        return rgba_arr
    h, w, _ = rgba_arr.shape
    y1 = max(0, np.min(y_idx) - padding)
    y2 = min(h, np.max(y_idx) + 1 + padding)
    x1 = max(0, np.min(x_idx) - padding)
    x2 = min(w, np.max(x_idx) + 1 + padding)
    return rgba_arr[y1:y2, x1:x2]

def save_webp_and_png(rgba_arr, base_path, max_h=160):
    """Saves both WebP and PNG at optimal web size with high quality."""
    im = Image.fromarray(rgba_arr, mode='RGBA')
    # If height > max_h, scale proportionally with Lanczos
    if im.height > max_h:
        new_w = int(round(im.width * (max_h / im.height)))
        im_scaled = im.resize((new_w, max_h), Image.Resampling.LANCZOS)
    else:
        im_scaled = im
        
    webp_path = base_path + '.webp'
    png_path = base_path + '.png'
    im_scaled.save(webp_path, 'WEBP', quality=95, method=6)
    im_scaled.save(png_path, 'PNG', optimize=True)
    print(f"  Saved: {webp_path} ({im_scaled.size[0]}x{im_scaled.size[1]})")

# =========================================================================
# 1. ALBOR DENTAL
# =========================================================================
print("Processing 1. Albor Dental...")
src_albor = os.path.join(LOGOS_SRC, 'Logo dental Albor Dental.png')
im_albor = Image.open(src_albor).convert('RGB')
rgba_albor_orig = crop_to_content(remove_background(im_albor, is_tooth=True, threshold=242))

# Light background version (logo-albor.webp): original navy and cyan on transparent
save_webp_and_png(rgba_albor_orig, os.path.join(OUTPUT_DIR, 'logo-albor'), max_h=150)

# Dark background version (logo-albor-light.webp):
# Navy text ALBOR and dark tooth contours -> crisp white #FFFFFF / mint #E0F2F1
# Cyan text DENTAL and screw -> bright vivid cyan #00F0FF
arr_albor_dark = rgba_albor_orig.copy().astype(float)
r, g, b, a = arr_albor_dark[:,:,0], arr_albor_dark[:,:,1], arr_albor_dark[:,:,2], arr_albor_dark[:,:,3]
# Detect navy blue pixels (high blue/green, low red, or low overall luminance)
is_navy = (r < 60) & (b > 60) & (b < 140) & (a > 30)
is_dark_text = (r < 70) & (g < 90) & (b < 130) & (a > 30)
is_cyan = (b > 180) & (g > 120) & (a > 30)

# Navy -> Pure White with slight cool tint
arr_albor_dark[is_dark_text, 0] = 255.0
arr_albor_dark[is_dark_text, 1] = 255.0
arr_albor_dark[is_dark_text, 2] = 255.0

# Cyan -> Vivid bright cyan
arr_albor_dark[is_cyan, 0] = 0.0
arr_albor_dark[is_cyan, 1] = 230.0
arr_albor_dark[is_cyan, 2] = 255.0

save_webp_and_png(arr_albor_dark.astype(np.uint8), os.path.join(OUTPUT_DIR, 'logo-albor-light'), max_h=150)

# =========================================================================
# 2. FILO SUR BARBERÍA
# =========================================================================
print("Processing 2. Filo Sur Barbería...")
src_filo = os.path.join(LOGOS_SRC, 'Emblema Vintage de Barbería Filo Sur.png')
im_filo = Image.open(src_filo).convert('RGB')
rgba_filo_orig = crop_to_content(remove_background(im_filo, is_tooth=False, threshold=242))

# Save original transparent (for light surfaces)
save_webp_and_png(rgba_filo_orig, os.path.join(OUTPUT_DIR, 'logo-filo-sur-dark'), max_h=150)

# Dark surface version (logo-filo-sur.webp):
# The ribbon is deep navy, "FILO SUR" is vintage cream with gold stroke.
# Below the ribbon: "HAIRCUTS & SHAVES" is dark navy [3, 27, 44].
# On dark background #12100E, brighten "HAIRCUTS & SHAVES" and dark outer outlines to vintage gold #D4AF37 / cream #F1EBDF
arr_filo_dark = rgba_filo_orig.copy().astype(float)
r, g, b, a = arr_filo_dark[:,:,0], arr_filo_dark[:,:,1], arr_filo_dark[:,:,2], arr_filo_dark[:,:,3]
# In lower 30% of image, dark text "HAIRCUTS & SHAVES"
h_f = arr_filo_dark.shape[0]
lower_mask = np.zeros_like(a, dtype=bool)
lower_mask[int(h_f * 0.78):, :] = True
is_lower_dark_text = lower_mask & (r < 70) & (g < 70) & (b < 80) & (a > 30)

# Transform lower dark text to vintage warm gold
arr_filo_dark[is_lower_dark_text, 0] = 212.0
arr_filo_dark[is_lower_dark_text, 1] = 175.0
arr_filo_dark[is_lower_dark_text, 2] = 55.0

# Slightly enhance the contrast of the navy banner border and scissors
save_webp_and_png(arr_filo_dark.astype(np.uint8), os.path.join(OUTPUT_DIR, 'logo-filo-sur'), max_h=150)

# =========================================================================
# 3. BRASAS & LEÑA (GASTRONOMÍA)
# =========================================================================
print("Processing 3. Brasas & Leña (Gastronomía)...")
src_brasa = os.path.join(LOGOS_SRC, 'Logo rústico Brasas & Leña.png')
im_brasa = Image.open(src_brasa).convert('RGB')
rgba_brasa_orig = crop_to_content(remove_background(im_brasa, is_tooth=False, threshold=242))

# Save original transparent (for light surfaces)
save_webp_and_png(rgba_brasa_orig, os.path.join(OUTPUT_DIR, 'logo-brasa27-dark'), max_h=150)

# Dark surface version (logo-brasa27.webp):
# The campfire logs and fire flames look stunning as-is!
# The script text "Brasas" and "Leña" and subtitle "RESTO · GRILL · BAR · 27" are dark brown/charcoal [30, 14, 3]
# Recolor dark brown text to warm cream #FAF7F2 / #F5EBE1 while keeping the orange '&' and flames vibrant!
arr_brasa_dark = rgba_brasa_orig.copy().astype(float)
r, g, b, a = arr_brasa_dark[:,:,0], arr_brasa_dark[:,:,1], arr_brasa_dark[:,:,2], arr_brasa_dark[:,:,3]
# Text is in lower 45% of image
h_b = arr_brasa_dark.shape[0]
text_zone = np.zeros_like(a, dtype=bool)
text_zone[int(h_b * 0.55):, :] = True

# Dark brown charcoal pixels in text zone (excluding the vibrant orange '&')
is_vibrant_orange = (r > 160) & (g < 100) & (b < 60)
is_dark_script = text_zone & (r < 75) & (g < 65) & (b < 60) & (a > 30) & ~is_vibrant_orange

# Map dark script to warm cream #FAF7F2
arr_brasa_dark[is_dark_script, 0] = 250.0
arr_brasa_dark[is_dark_script, 1] = 247.0
arr_brasa_dark[is_dark_script, 2] = 242.0

save_webp_and_png(arr_brasa_dark.astype(np.uint8), os.path.join(OUTPUT_DIR, 'logo-brasa27'), max_h=150)

# =========================================================================
# 4. ANDÉN VIAJES
# =========================================================================
print("Processing 4. Andén Viajes...")
src_anden = os.path.join(LOGOS_SRC, 'Logo de viajes Andén Viajes.png')
im_anden = Image.open(src_anden).convert('RGB')
rgba_anden_orig = crop_to_content(remove_background(im_anden, is_tooth=False, threshold=242))

# Paleta de la demo (2026-10-29): océano #165A7A, coral #EE7A55.
# Cobalt blue (suitcase, wordmark, subtitle) -> ocean; yellow airplane and trail -> coral.
# Each pixel is treated as white + α·(color - white), so the anti-aliasing survives the recolor.
ANDEN_OCEAN = (0x16, 0x5A, 0x7A)
ANDEN_CORAL = (0xEE, 0x7A, 0x55)

src_rgb = rgba_anden_orig.astype(float)
r, g, b, a = src_rgb[:,:,0], src_rgb[:,:,1], src_rgb[:,:,2], src_rgb[:,:,3]
is_cobalt = ((b - r) > 40) & (a > 10)
is_yellow = ((r - b) > 80) & (g > 90) & (a > 10)
mix_cobalt = np.clip((255.0 - r) / 245.0, 0, 1)
mix_yellow = np.clip((255.0 - b) / 255.0, 0, 1)

def paint(arr, mask, mix, target):
    for c in range(3):
        arr[mask, c] = 255.0 + mix[mask] * (target[c] - 255.0)

# Light surface version (logo-anden.webp): ocean + coral on transparent
arr_anden = src_rgb.copy()
paint(arr_anden, is_cobalt, mix_cobalt, ANDEN_OCEAN)
paint(arr_anden, is_yellow, mix_yellow, ANDEN_CORAL)
save_webp_and_png(arr_anden.astype(np.uint8), os.path.join(OUTPUT_DIR, 'logo-anden'), max_h=150)

# Dark surface version (logo-anden-light.webp): white + coral
arr_anden_dark = src_rgb.copy()
arr_anden_dark[is_cobalt, 0:3] = 255.0
paint(arr_anden_dark, is_yellow, mix_yellow, ANDEN_CORAL)
save_webp_and_png(arr_anden_dark.astype(np.uint8), os.path.join(OUTPUT_DIR, 'logo-anden-light'), max_h=150)

# =========================================================================
# 5. CASA JUNCO (PANEL)
# =========================================================================
print("Processing 5. Casa Junco (Panel)...")
src_junco = os.path.join(LOGOS_SRC, 'Casa Junco_ Cerámica Botánica Editorial.png')
im_junco = Image.open(src_junco).convert('RGB')
rgba_junco_orig = crop_to_content(remove_background(im_junco, is_tooth=False, threshold=242))

# Save original transparent (for light surfaces)
save_webp_and_png(rgba_junco_orig, os.path.join(OUTPUT_DIR, 'logo-casa-junco'), max_h=150)

# Dark surface version (logo-casa-junco-light.webp):
# "Casa Junco" wordmark and subtitle are dark charcoal [60, 59, 48].
# On dark slate #0F172A:
# Recolor dark text to crisp warm linen white #FAF7F2 / #F1F5F9.
# Terracotta vase and olive branches retain their natural pottery colors.
# Oval frame becomes subtle antique gold #C5A880.
arr_junco_dark = rgba_junco_orig.copy().astype(float)
r, g, b, a = arr_junco_dark[:,:,0], arr_junco_dark[:,:,1], arr_junco_dark[:,:,2], arr_junco_dark[:,:,3]

# Text area is in right 70% of image
w_j = arr_junco_dark.shape[1]
text_zone_j = np.zeros_like(a, dtype=bool)
text_zone_j[:, int(w_j * 0.32):] = True

is_dark_wordmark = text_zone_j & (r < 95) & (g < 95) & (b < 95) & (a > 25)

# Transform text to warm linen white
arr_junco_dark[is_dark_wordmark, 0] = 250.0
arr_junco_dark[is_dark_wordmark, 1] = 247.0
arr_junco_dark[is_junco_dark := is_dark_wordmark, 2] = 242.0

# Frame area (left 35%): delicate border
left_zone = ~text_zone_j
is_frame = left_zone & (r > 130) & (r < 210) & (g > 110) & (g < 190) & (b > 80) & (b < 160) & (a > 20) & (a < 180)
arr_junco_dark[is_frame, 0] = 210.0
arr_junco_dark[is_frame, 1] = 185.0
arr_junco_dark[is_frame, 2] = 145.0

save_webp_and_png(arr_junco_dark.astype(np.uint8), os.path.join(OUTPUT_DIR, 'logo-casa-junco-light'), max_h=150)

# =========================================================================
# 6. TOLVA (PANEL · distribuidora de café de especialidad)
# =========================================================================
print("Processing 6. Tolva (Panel)...")
src_tolva = os.path.join(LOGOS_SRC, 'Tolva_ Tostadores de especialidad.png')
im_tolva = Image.open(src_tolva).convert('RGB')
rgba_tolva_orig = crop_to_content(remove_background(im_tolva, is_tooth=False, threshold=242))

# Light background version (logo-tolva.webp): espresso and copper on transparent
save_webp_and_png(rgba_tolva_orig, os.path.join(OUTPUT_DIR, 'logo-tolva'), max_h=150)

# Dark surface version (logo-tolva-light.webp), for the sidebar #0F172A and the order slip:
# Espresso wordmark, subtitle and emblem outlines [30, 14, 8] -> warm crema #F5EDE3.
# Copper roaster drum and hopper keep their color.
arr_tolva_dark = rgba_tolva_orig.copy().astype(float)
r, g, b, a = arr_tolva_dark[:,:,0], arr_tolva_dark[:,:,1], arr_tolva_dark[:,:,2], arr_tolva_dark[:,:,3]
is_espresso = (r < 110) & (g < 90) & (b < 80) & (a > 25)
arr_tolva_dark[is_espresso, 0] = 245.0
arr_tolva_dark[is_espresso, 1] = 237.0
arr_tolva_dark[is_espresso, 2] = 227.0

save_webp_and_png(arr_tolva_dark.astype(np.uint8), os.path.join(OUTPUT_DIR, 'logo-tolva-light'), max_h=150)

print("\nAll 6 demo logos processed and exported successfully!")
