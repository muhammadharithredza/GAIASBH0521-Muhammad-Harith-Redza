# Example 5: image restoration - blur the scikit-image astronaut, add noise, then restore it with unsupervised Wiener deconvolution
from scipy.signal import convolve2d as conv2
from skimage import color, data, restoration
import matplotlib.pyplot as plt
import numpy as np

# Set up a random number generator for adding noise later
rng = np.random.default_rng()

# Prepare the image: load the built-in astronaut and convert it to grayscale
# Restoration math is easier to learn on one color channel rather than three (RGB)
astro = color.rgb2gray(data.astronaut())

# Create a "blur" filter (Point Spread Function - PSF)
# This is a 5x5 matrix where every value is 1/25, so it averages neighbouring pixels
psf = np.ones((5, 5)) / 25

# Apply the blur to the image using convolution (simulates an out-of-focus camera)
astro = conv2(astro, psf, 'same')

# Add "grain" (random noise), scaled to the image's own intensity spread
astro += 0.1 * astro.std() * rng.standard_normal(astro.shape)

# Wiener deconvolution: tries to reverse the blur while ignoring the random noise
# "unsupervised" means it estimates how much noise there is by itself
deconvolved, _ = restoration.unsupervised_wiener(astro, psf)

# Side-by-side comparison
fig, ax = plt.subplots(nrows=1, ncols=2, figsize=(8, 5), sharex=True, sharey=True)

plt.gray()  # show images in grayscale

ax[0].imshow(astro, vmin=deconvolved.min(), vmax=deconvolved.max())
ax[0].axis('off')
ax[0].set_title('Blurred and Noisy')

ax[1].imshow(deconvolved)
ax[1].axis('off')
ax[1].set_title('Restored (Wiener)')

fig.tight_layout()
plt.show()
