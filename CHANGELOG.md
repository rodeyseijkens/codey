# Changelog

## [0.6.1](https://github.com/rodeyseijkens/codey/compare/v0.6.0...v0.6.1) (2026-12-17)


### Bug Fixes

* keep the editor flow unblocked when suspend or resume fails ([79a011a](https://github.com/rodeyseijkens/codey/commit/79a011a52934d3989645d21cd52c0298dd94a157))
* let q quit the pager when stdin is piped ([a03bb1a](https://github.com/rodeyseijkens/codey/commit/a03bb1ab55c84690b81e82d2c6b13de440b45b01))
* restore the terminal when quitting from the fatal-error screen ([e60fc76](https://github.com/rodeyseijkens/codey/commit/e60fc767e2e4e5b873d313bb2e7ab7a8e756f491))
* wait for the renderer to suspend before opening the editor ([c9ac34e](https://github.com/rodeyseijkens/codey/commit/c9ac34eccd7ac43dbd509a7bd5949301ad808dc7))

## [0.6.0](https://github.com/rodeyseijkens/codey/compare/v0.5.0...v0.6.0) (2026-09-30)


### Features

* add fuzzy match helpers for sidebar file filtering ([4855682](https://github.com/rodeyseijkens/codey/commit/4855682f5fb120569b4754b8cc23f40deaab635e))
* add open-changes-search command for the changes pane ([89716d2](https://github.com/rodeyseijkens/codey/commit/89716d239ba4d198951bf02fa986832634a66a8d))
* filter sidebar rows by query ([e521a96](https://github.com/rodeyseijkens/codey/commit/e521a96b14d70d0f4d12d027c0f0e6873bdaee9c))
* render changes pane file filter input ([6a55092](https://github.com/rodeyseijkens/codey/commit/6a55092762037429946e2d8bf7d498fd018c8b5d))


### Bug Fixes

* expand collapsed sections while the file filter is active ([d008efe](https://github.com/rodeyseijkens/codey/commit/d008efebbf123a213fdba688b9eb5af49c67e0ad))

## [0.5.0](https://github.com/rodeyseijkens/codey/compare/v0.4.0...v0.5.0) (2026-09-29)


### ⚠ BREAKING CHANGES

* the `view` config key is no longer accepted.

### Features

* add changesFileView and commitFilesView settings ([0fb6bcf](https://github.com/rodeyseijkens/codey/commit/0fb6bcf1d55427c50084fc1ecc1e6aeaa9720cf0))
* add collapsible file tree to the commit pane ([6e2db87](https://github.com/rodeyseijkens/codey/commit/6e2db874d6d2285e55fc165bf8ac9b38e34d93f2))
* add commit pane height resize keys with config ([5bfaca9](https://github.com/rodeyseijkens/codey/commit/5bfaca9f97966df494b62c953644731f26a3d0ad))
* confirm before amending with no staged changes ([18087fb](https://github.com/rodeyseijkens/codey/commit/18087fb7ec28227acfb41f4d3a45fc8be70adc7e))
* derive bottom bar key hints from the active keybindings ([bffdea5](https://github.com/rodeyseijkens/codey/commit/bffdea5a64f97aed0ab62f63c60b03f8e7a175d0))
* drag the commit pane border to resize its height ([2ac48cb](https://github.com/rodeyseijkens/codey/commit/2ac48cb90407893d0be334968bb28ca16a596de8))
* draw a full-height left rail on the diff pane ([b101da4](https://github.com/rodeyseijkens/codey/commit/b101da4ea17d2d6e4f5b454dc2b2fd90210fbb66))
* make unstage-all cursor-aware ([a9a9e60](https://github.com/rodeyseijkens/codey/commit/a9a9e60ade88373f2f46be2a9cd874030945fe10))
* make view and folder toggles focus-aware ([fdba294](https://github.com/rodeyseijkens/codey/commit/fdba294ee3c0bc09a330939f15f486a768aa1906))
* offer rebase or force pull when branches have diverged ([9d39868](https://github.com/rodeyseijkens/codey/commit/9d398687ff2357d5263d9c1364ed71536eceee9c))
* resize the sidebar with shift+arrow and shift+h/l keys ([b693cd6](https://github.com/rodeyseijkens/codey/commit/b693cd67eec01e45cddf18b7f61d2300c2709558))


### Bug Fixes

* keep git-edit to commit header and file rows ([c391277](https://github.com/rodeyseijkens/codey/commit/c391277874a1b581a6c8426e3648766202363b1b))
* place commit renames at their destination path ([6d8088a](https://github.com/rodeyseijkens/codey/commit/6d8088ae19f8cd21861dd58a943a7f7ada832dc4))
* resolve brace-form rename numstat paths ([7437923](https://github.com/rodeyseijkens/codey/commit/7437923b70b8c40d7e6756ef4a25be668c926293))

## [0.4.0](https://github.com/rodeyseijkens/codey/compare/v0.3.0...v0.4.0) (2026-09-22)


### Features

* add line ranges to comment models ([2f72e3c](https://github.com/rodeyseijkens/codey/commit/2f72e3ced68ae9cb6757082cd5c5bc8140943bde))
* collapse the diff's trailing unchanged lines ([b2c1084](https://github.com/rodeyseijkens/codey/commit/b2c1084b9352f00561cd59c2b54c0d59a784ef9c))
* comment on commit diffs from the commits pane ([6b8ae42](https://github.com/rodeyseijkens/codey/commit/6b8ae42a15da31d02bbbd18f91ccb89bbe3327ab))
* fold single-directory chains in the tree view ([8fd1f26](https://github.com/rodeyseijkens/codey/commit/8fd1f26613feb9a94611e5c65b15ea4bd1eee9bb))
* move refresh and comment status into the top bar ([444355c](https://github.com/rodeyseijkens/codey/commit/444355cb1ef947a7ffaca51e69b56878b7c68460))
* populate line ranges when creating comments ([f0970ff](https://github.com/rodeyseijkens/codey/commit/f0970ffd2c123b6906dac5df3ec82f534a9f81d8))


### Bug Fixes

* reword the selected commit instead of HEAD ([7e35727](https://github.com/rodeyseijkens/codey/commit/7e357275349881d98a164daa53c436b7d2017f48))
* show inactive border on diff and changes panes ([38390c0](https://github.com/rodeyseijkens/codey/commit/38390c0a92efa012c42186d70b47b1f97839357b))
* use line range labels in sent comments ([303d54a](https://github.com/rodeyseijkens/codey/commit/303d54a984f7a9addeebefe07f9ca591a5bdc593))

## [0.3.0](https://github.com/rodeyseijkens/codey/compare/v0.2.0...v0.3.0) (2026-09-21)


### Features

* add diff row window module ([26f8c2b](https://github.com/rodeyseijkens/codey/commit/26f8c2bda38d939e334a09bb95c1a27d68401abc))
* add sidebar control and layout mode icon glyphs ([e6664a7](https://github.com/rodeyseijkens/codey/commit/e6664a799f9eef847a9b91a4c16a41c88df483f2))
* add toggle-folders command with no default keybinding ([add33b1](https://github.com/rodeyseijkens/codey/commit/add33b1c5faded5d1be0d4a4fa40e6d05681b68b))
* add VHS screenshot pipeline for the README ([6bdf97a](https://github.com/rodeyseijkens/codey/commit/6bdf97ad180406eefd6c2aef22db15c00fbf24f7))
* collapse or expand all tree folders via toggleAllTreeFolders ([2ee6b4c](https://github.com/rodeyseijkens/codey/commit/2ee6b4c4b82bced167fc5b6d24900e4d8b48ef65))
* mount only the visible diff row window ([dd53164](https://github.com/rodeyseijkens/codey/commit/dd531642e88943a7d055644a1938f6d44a6f3707))
* move diff pane title onto the border with a clickable layout mode icon ([f4aef28](https://github.com/rodeyseijkens/codey/commit/f4aef28c3b9fec67fac7d8e587c4d3ce5d21f5a4))
* move notifications to the top right of the top bar ([37582ad](https://github.com/rodeyseijkens/codey/commit/37582add46c0442d3081cea201cfae7cfc2829b7))
* move refreshing state to the top bar ([6883f6f](https://github.com/rodeyseijkens/codey/commit/6883f6fac9e1bf31f7ac2716158db6b0f6f1ebee))
* replace sidebar border title with clickable view, collapse, and refresh icons ([8daf837](https://github.com/rodeyseijkens/codey/commit/8daf8372d78d3db812ad1a580f4eadbb3e722e6e))
* simplify top bar to branch, loader mode, and watch ([41a4375](https://github.com/rodeyseijkens/codey/commit/41a4375036af4b94b273faeaa593b94f7d221d44))


### Bug Fixes

* account for note guide column in measured row heights ([a7940c6](https://github.com/rodeyseijkens/codey/commit/a7940c6ec649ee916bd99a523815580b923eb424))
* measure comment cards at their rendered height ([df6e342](https://github.com/rodeyseijkens/codey/commit/df6e342aabc6938b7f3923638e7a6aebb74c3e13))
* move diff search overlay to the left side of the chrome row ([c2f2970](https://github.com/rodeyseijkens/codey/commit/c2f29701e9a4c6c005526becc3f302825bfe96b9))
* only count visible folders when toggling all tree folders ([7d818ec](https://github.com/rodeyseijkens/codey/commit/7d818ec4054b4bf9360f35e27d10a8041d66eccf))
* open codey pane in new workspace checkout ([ddc26b5](https://github.com/rodeyseijkens/codey/commit/ddc26b5d8b0eefa8e3ae0b6a15a103821f782c2a))
* set width to 100% for DiffPaneChrome ([fde0e5c](https://github.com/rodeyseijkens/codey/commit/fde0e5c73498ffc18d2b07c71641265e5013ebfc))


### Performance Improvements

* emit canonical-layout index maps from diff row builders ([8981b91](https://github.com/rodeyseijkens/codey/commit/8981b91836fddc230390d4c9bd4d5e7dde29cac0))
* match search against registered diff rows ([843255a](https://github.com/rodeyseijkens/codey/commit/843255aebdd125767372159df82bc3a38978dd4e))
* reuse cached canonical rows and memoize patch parsing ([b3f93de](https://github.com/rodeyseijkens/codey/commit/b3f93deeb45533fbde4c47be7c2f9aef4776c70b))

## [0.2.0](https://github.com/rodeyseijkens/codey/compare/v0.1.4...v0.2.0) (2026-09-16)


### Features

* add -v shorthand for --version ([9bf8657](https://github.com/rodeyseijkens/codey/commit/9bf86571322ded5bf2284830f2b95f5476fb06d6))
* open focused file in editor with E ([1247bce](https://github.com/rodeyseijkens/codey/commit/1247bcec45bc1a0f180e3b78d436521516968f84))
* support pierre themes and any shiki theme id ([2848035](https://github.com/rodeyseijkens/codey/commit/284803595f39cef0421815977d9c226d7c51ac02))


### Bug Fixes

* fetch herdr plugin binary on install ([d6045da](https://github.com/rodeyseijkens/codey/commit/d6045da39d76acb5ecb2a7cf53c64e8cdfcbc6e7))
* harden herdr plugin install path ([152269a](https://github.com/rodeyseijkens/codey/commit/152269a8a801c2b70e23bf78bc6cd883ab373e1b))
* normalize resolved theme colors to opaque sRGB hex ([d2454b7](https://github.com/rodeyseijkens/codey/commit/d2454b747203f81ff00f5239b6eb059cb19844e9))
* render display-p3 token colors as srgb ([a4a007d](https://github.com/rodeyseijkens/codey/commit/a4a007dfbb1ed87d0d96a902be3223c9fead47d2))
* scroll help overlay with j/k and arrow keys ([3e6e38b](https://github.com/rodeyseijkens/codey/commit/3e6e38bd2b4572d701ded3326e0f2fc4342d33eb))

## [0.1.4](https://github.com/rodeyseijkens/codey/compare/v0.1.3...v0.1.4) (2026-09-12)


### Bug Fixes

* clear reword draft on ctrl+c ([958a05b](https://github.com/rodeyseijkens/codey/commit/958a05b9443c9aa38f8a85d46d021b29b361e127))
* prefill reword input with original commit message ([cfc86d5](https://github.com/rodeyseijkens/codey/commit/cfc86d56d64d8952f75dc1823118ae2fb79ceab8))
* replace em dash escapes in commit placeholder text ([042d440](https://github.com/rodeyseijkens/codey/commit/042d4403bd526a4b832c228b39e80fb663bbc7fa))

## [0.1.3](https://github.com/rodeyseijkens/codey/compare/v0.1.2...v0.1.3) (2026-09-07)


### Bug Fixes

* fail fast when npm CLI is too old for trusted publishing ([#9](https://github.com/rodeyseijkens/codey/issues/9)) ([bc13f57](https://github.com/rodeyseijkens/codey/commit/bc13f577eabd1aa5b259d9c5b88213274d96c12a))

## [0.1.2](https://github.com/rodeyseijkens/codey/compare/v0.1.1...v0.1.2) (2026-09-05)


### Bug Fixes

* release-please inline markers and chained publish workflow ([#6](https://github.com/rodeyseijkens/codey/issues/6)) ([fe252ef](https://github.com/rodeyseijkens/codey/commit/fe252ef8f429aacbaf9530c9842506250563b011))

## [0.1.1](https://github.com/rodeyseijkens/codey/compare/v0.1.0...v0.1.1) (2026-09-05)


### Bug Fixes

* skip already-published packages and set gh token for asset upload ([e77bf4c](https://github.com/rodeyseijkens/codey/commit/e77bf4ceb17a075b054c2375c82d8be5d73994ac))
