#pragma once

// Ecosystem commands of the rimkit CLI: tests, diagnostics, publishing, assets, content checks, translation and release checks.
#include <filesystem>
#include <functional>
#include <map>
#include <string>
#include <vector>

namespace rkcli {

namespace fs = std::filesystem;

struct ModMeta {
    std::string name, author, package_id, description, mod_version, url, license, changelog, workshop_id;
    std::vector<std::string> game_versions, capabilities, tags, depends, load_after, load_before, incompatible;
    std::map<std::string, std::vector<std::string>> version_folders;
    bool caps_declared = false;
    int perf_budget_us = 300;
    int api_level = 0;
};

// Set by main.cpp: copies a mod's shippable folders.
extern std::function<void(const fs::path&, const fs::path&)> copy_payload;

// Steam's own folder plus every library in its steamapps/libraryfolders.vdf. Empty when Steam is not installed.
std::vector<fs::path> steam_libraries();
// The RimWorld install: the RimWorldDir (or RIMWORLD_DIR) environment variable, else steamapps/common/RimWorld in a Steam
// library. Empty when not found. No fixed install paths.
fs::path find_rimworld_dir();

bool load_meta(const fs::path& mod_dir, ModMeta& meta, std::string& err);
// Folders that hold Defs, Patches and Languages: the mod root, Common/ and every folder named in meta.version_folders that exists.
std::vector<fs::path> content_roots(const fs::path& mod_dir);
// About/RimKit.json (version, capabilities, budget) and LoadFolders.xml, written next to About.xml by rimkit mod sync.
int write_extras(const fs::path& mod_dir);
// LICENSE, CREDITS, CHANGELOG, Workshop.md and a first test for a new mod.
void scaffold_extras(const fs::path& out, const std::string& name, const std::string& package_id);

int cmd_test(const fs::path& mod_dir, const std::vector<std::string>& args);
int cmd_diag(const std::vector<std::string>& args);
int cmd_publish(const fs::path& mod_dir, const std::vector<std::string>& args);
int cmd_assets(const fs::path& mod_dir, const std::vector<std::string>& args);
int cmd_i18n(const fs::path& mod_dir, const std::vector<std::string>& args);
// Defs, patches, textures and translation keys. Returns the number of errors. Warnings print but do not count.
int content_check(const fs::path& mod_dir, bool quiet);
int cmd_release_check(const fs::path& mod_dir);
// Checks a mod against the RimKit Standard (docs/standard/rks.md, section 13) and prints the level it reaches, 0 to 3.
int cmd_conform(const fs::path& mod_dir, const std::vector<std::string>& args);

}  // namespace rkcli
