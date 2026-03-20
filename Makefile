EXTENSION_SLUG := youtube-window-fill
VERSION := $(shell node -p "require('./manifest.json').version")
DIST_DIR := dist
ZIP_PATH := $(DIST_DIR)/$(EXTENSION_SLUG)-$(VERSION).zip
PACKAGE_INPUTS := manifest.json src assets

.PHONY: package clean

package: $(ZIP_PATH)

$(ZIP_PATH): $(PACKAGE_INPUTS)
	mkdir -p $(DIST_DIR)
	rm -f $(ZIP_PATH)
	cd . && zip -rq $(ZIP_PATH) $(PACKAGE_INPUTS)

clean:
	rm -rf $(DIST_DIR)
