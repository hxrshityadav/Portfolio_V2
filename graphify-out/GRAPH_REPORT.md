# Graph Report - .  (2026-07-11)

## Corpus Check
- Large corpus: 289 files · ~1,256,754 words. Semantic extraction will be expensive (many Claude tokens). Consider running on a subfolder.

## Summary
- 1053 nodes · 1934 edges · 133 communities (63 shown, 70 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 11 edges (avg confidence: 0.55)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- UI Components (App)
- UI Components (Components)
- UI Components (Components)
- UI Components (Components)
- SVG Icons (Components)
- UI Components (Components)
- UI Components (Components)
- UI Components (Components)
- Root Module (knip)
- Root Module (tsconfig)
- SVG Icons (Components)
- UI Components (Components)
- SVG Icons (Components)
- UI Components (Components)
- Root Module (components)
- Tech Badges (Components)
- Tech Badges (Components)
- Root Module (package)
- UI Components (Components)
- UI Components (Components)
- SVG Icons (Config)
- UI Components (Components)
- UI Components (Components)
- Root Module (package)
- SVG Icons (Components)
- Tech Badges (Components)
- UI Components (Components)
- Configuration (Components)
- Tech Badges (Components)
- Root Module (package)
- UI Components (Components)
- UI Components (Components)
- UI Components (Components)
- Configuration (App)
- Root Module (.prettierrc)
- Public Module
- App Module
- UI Components (Components)
- Root Module (package)
- Root Module (eslint.config)
- UI Components (Components)
- Validate Module
- Root Module (package)
- Root Module (package)
- Root Module (package)
- Root Module (package)
- Root Module (package)
- Root Module (package)
- Root Module (package)
- Root Module (package)
- Root Module (package)
- Root Module (package)
- .Husky Module
- Root Module (package)
- Root Module (package)
- Root Module (package)
- Root Module (package)
- Root Module (package)
- Root Module (package)
- Root Module (package)
- Root Module (next.config)
- Root Module (package)
- Root Module (package)
- Root Module (package)
- Root Module (package)
- Root Module (package)
- Root Module (package)
- Root Module (package)
- Root Module (package)
- Root Module (package)
- Root Module (package)
- Root Module (package)
- Root Module (package)
- Root Module (package)
- Root Module (package)
- Root Module (package)
- Root Module (package)
- Root Module (package)
- Root Module (package)
- Root Module (package)
- Root Module (package)
- Root Module (package)
- Root Module (package)
- Root Module (package)
- Root Module (package)
- Root Module (package)
- Root Module (package)
- Root Module (package)
- Root Module (package)
- Root Module (package)
- Root Module (package)
- Root Module (package)
- Root Module (package)
- Root Module (package)
- Root Module (package)
- Root Module (package)
- Root Module (package)
- Root Module (package)
- Root Module (package)
- Root Module (package)
- Root Module (package)
- Root Module (package)
- Root Module (package)
- Root Module (package)
- Root Module (package)
- Root Module (package)
- Root Module (package)
- Root Module (package)
- Root Module (package)
- Root Module (package)
- Root Module (package)
- Root Module (postcss.config)
- Configuration (Config)

## God Nodes (most connected - your core abstractions)
1. `cn()` - 237 edges
2. `Container()` - 26 edges
3. `Button()` - 22 edges
4. `ignoreDependencies` - 17 edges
5. `Separator()` - 17 edges
6. `useHapticFeedback()` - 17 edges
7. `react` - 16 edges
8. `compilerOptions` - 16 edges
9. `scripts` - 12 edges
10. `generateMetadata()` - 12 edges

## Surprising Connections (you probably didn't know these)
- `CommandMenu()` --references--> `react`  [EXTRACTED]
  src/components/common/CommandMenu.tsx → package.json
- `CalendarDayButton()` --references--> `react`  [EXTRACTED]
  src/components/ui/calendar.tsx → package.json
- `Carousel()` --references--> `react`  [EXTRACTED]
  src/components/ui/carousel.tsx → package.json
- `useCarousel()` --references--> `react`  [EXTRACTED]
  src/components/ui/carousel.tsx → package.json
- `useFormField()` --references--> `react`  [EXTRACTED]
  src/components/ui/form.tsx → package.json

## Import Cycles
- None detected.

## Communities (133 total, 70 thin omitted)

### Community 0 - "UI Components (App)"
Cohesion: 0.05
Nodes (52): BlogPageClient(), BlogPageClientProps, getBlogPostsByTagClient(), BlogPage(), BlogPostPage(), BlogPostPageProps, generateMetadata(), generateStaticParams() (+44 more)

### Community 1 - "UI Components (Components)"
Cohesion: 0.06
Nodes (41): BackToTop(), ChatBubble(), initialMessages, Message, FontSizeControls(), ChatBubbleIcon(), SendIcon(), Avatar() (+33 more)

### Community 2 - "UI Components (Components)"
Cohesion: 0.07
Nodes (33): Certificate, CertificatesGalleryProps, navigationItems, CallToActionProps, CTA(), Card(), CardAction(), CardContent() (+25 more)

### Community 3 - "UI Components (Components)"
Cohesion: 0.07
Nodes (26): dmSans, metadata, spaceMono, UmamiAnalytics(), CommandMenu(), OnekoCat(), ThemeProvider(), Animation (+18 more)

### Community 4 - "SVG Icons (Components)"
Cohesion: 0.07
Nodes (21): metadata, metadata, connectLinks, Footer(), getOrdinalSuffix(), navigateLinks, LinkCard(), LinkCardProps (+13 more)

### Community 5 - "UI Components (Components)"
Cohesion: 0.06
Nodes (34): Input(), Sheet(), SheetContent(), SheetDescription(), SheetFooter(), SheetHeader(), SheetOverlay(), SheetTitle() (+26 more)

### Community 6 - "UI Components (Components)"
Cohesion: 0.11
Nodes (21): CodeCopyButtonProps, Skill(), SkillProps, ExperienceCard(), ExperienceCardProps, parseDescription(), ExperienceListProps, ProjectCard() (+13 more)

### Community 7 - "UI Components (Components)"
Cohesion: 0.11
Nodes (24): AccordionContent(), AccordionItem(), AccordionTrigger(), BreadcrumbEllipsis(), BreadcrumbItem(), BreadcrumbLink(), BreadcrumbList(), BreadcrumbPage() (+16 more)

### Community 8 - "Root Module (knip)"
Cohesion: 0.07
Nodes (29): entry, ignore, ignoreDependencies, ignoreExportsUsedInFile, interface, type, project, $schema (+21 more)

### Community 9 - "Root Module (tsconfig)"
Cohesion: 0.07
Nodes (28): dom, dom.iterable, esnext, next-env.d.ts, .next/types/**/*.ts, node_modules, ./src/*, **/*.ts (+20 more)

### Community 10 - "SVG Icons (Components)"
Cohesion: 0.14
Nodes (22): generateMetadata(), generateStaticParams(), ProjectCaseStudyPage(), ProjectCaseStudyPageProps, ProjectContent(), ProjectContentProps, ProjectNavigation(), ProjectNavigationProps (+14 more)

### Community 11 - "UI Components (Components)"
Cohesion: 0.13
Nodes (19): contactFormSchema, ContactFormValues, SectionHeading(), SectionHeadingBody(), SectionHeadingProps, SectionHeadingTagline(), SectionHeadingTitle(), FormControl() (+11 more)

### Community 12 - "SVG Icons (Components)"
Cohesion: 0.15
Nodes (9): metadata, Container(), SectionHeading(), SectionHeadingProps, Projects(), setup, Gear(), projects (+1 more)

### Community 13 - "UI Components (Components)"
Cohesion: 0.10
Nodes (7): Checkbox(), HoverCardContent(), PopoverContent(), Progress(), ResizableHandle(), ResizablePanelGroup(), Switch()

### Community 14 - "Root Module (components)"
Cohesion: 0.11
Nodes (17): aliases, components, hooks, lib, ui, utils, iconLibrary, rsc (+9 more)

### Community 15 - "Tech Badges (Components)"
Cohesion: 0.16
Nodes (9): ExperienceListItem(), AWS(), CSS(), ExpressJs(), Figma(), Html(), NestJs(), experiences (+1 more)

### Community 16 - "Tech Badges (Components)"
Cohesion: 0.14
Nodes (7): ProjectComponents, TechnologyComponents, Bun(), MongoDB(), NodeJs(), Prisma(), TypeScript()

### Community 17 - "Root Module (package)"
Cohesion: 0.12
Nodes (17): @calcom/embed-react, date-fns, @mdx-js/react, next-view-transitions, dependencies, @calcom/embed-react, date-fns, @mdx-js/react (+9 more)

### Community 18 - "UI Components (Components)"
Cohesion: 0.12
Nodes (12): react, react, FormItem(), InputOTP(), InputOTPGroup(), InputOTPSlot(), ScrollArea(), ScrollBar() (+4 more)

### Community 19 - "UI Components (Components)"
Cohesion: 0.12
Nodes (11): Menubar(), MenubarCheckboxItem(), MenubarContent(), MenubarItem(), MenubarLabel(), MenubarRadioItem(), MenubarSeparator(), MenubarShortcut() (+3 more)

### Community 20 - "SVG Icons (Config)"
Cohesion: 0.18
Nodes (6): NextJs(), about, chatSuggestions, heroConfig, skillComponents, socialLinks

### Community 21 - "UI Components (Components)"
Cohesion: 0.12
Nodes (9): ContextMenuCheckboxItem(), ContextMenuContent(), ContextMenuItem(), ContextMenuLabel(), ContextMenuRadioItem(), ContextMenuSeparator(), ContextMenuShortcut(), ContextMenuSubContent() (+1 more)

### Community 22 - "UI Components (Components)"
Cohesion: 0.12
Nodes (9): DropdownMenuCheckboxItem(), DropdownMenuContent(), DropdownMenuItem(), DropdownMenuLabel(), DropdownMenuRadioItem(), DropdownMenuSeparator(), DropdownMenuShortcut(), DropdownMenuSubContent() (+1 more)

### Community 23 - "Root Module (package)"
Cohesion: 0.13
Nodes (15): eslint, eslint-config-next, devDependencies, eslint, eslint-config-next, knip, prettier, prettier-plugin-tailwindcss (+7 more)

### Community 24 - "SVG Icons (Components)"
Cohesion: 0.22
Nodes (8): metadata, Keyboard(), Laptop(), Monitor(), Mouse(), devices, software, webExtensions

### Community 25 - "Tech Badges (Components)"
Cohesion: 0.26
Nodes (7): Firebase(), Java(), JavaScript(), ReactIcon(), SpringBoot(), TailwindCss(), mySkills

### Community 26 - "UI Components (Components)"
Cohesion: 0.20
Nodes (13): Carousel(), CarouselApi, CarouselContent(), CarouselContext, CarouselContextProps, CarouselItem(), CarouselNext(), CarouselOptions (+5 more)

### Community 27 - "Configuration (Components)"
Cohesion: 0.19
Nodes (11): APIItem, buildGrid(), ContributionDay, DARK, DAY_LABELS, filterLastYear(), Github(), LEVEL_MAP (+3 more)

### Community 28 - "Tech Badges (Components)"
Cohesion: 0.22
Nodes (5): BootStrap(), Github(), PostgreSQL(), Postman(), Vercel()

### Community 29 - "Root Module (package)"
Cohesion: 0.17
Nodes (12): scripts, build, dev, format, format:all, format:prettierrc, format:prettierrcjson, knip (+4 more)

### Community 30 - "UI Components (Components)"
Cohesion: 0.17
Nodes (8): AlertDialogAction(), AlertDialogCancel(), AlertDialogContent(), AlertDialogDescription(), AlertDialogFooter(), AlertDialogHeader(), AlertDialogOverlay(), AlertDialogTitle()

### Community 31 - "UI Components (Components)"
Cohesion: 0.18
Nodes (7): SelectContent(), SelectItem(), SelectLabel(), SelectScrollDownButton(), SelectScrollUpButton(), SelectSeparator(), SelectTrigger()

### Community 32 - "UI Components (Components)"
Cohesion: 0.22
Nodes (9): NavigationMenu(), NavigationMenuContent(), NavigationMenuIndicator(), NavigationMenuItem(), NavigationMenuLink(), NavigationMenuList(), NavigationMenuTrigger(), navigationMenuTriggerStyle (+1 more)

### Community 33 - "Configuration (App)"
Cohesion: 0.31
Nodes (7): chatSchema, checkRateLimit(), getClientIP(), POST(), rateLimitStore, sanitizeInput(), systemPrompt

### Community 34 - "Root Module (.prettierrc)"
Cohesion: 0.25
Nodes (7): plugins, printWidth, semi, singleQuote, tabWidth, trailingComma, prettier-plugin-tailwindcss

### Community 35 - "Public Module"
Cohesion: 0.57
Nodes (6): frame(), idle(), init(), onAnimationFrame(), resetIdleAnimation(), setSprite()

### Community 36 - "App Module"
Cohesion: 0.38
Nodes (5): checkRateLimit(), contactSchema, getClientIP(), POST(), rateLimitStore

### Community 37 - "UI Components (Components)"
Cohesion: 0.43
Nodes (5): ToggleGroup(), ToggleGroupContext, ToggleGroupItem(), Toggle(), toggleVariants

### Community 38 - "Root Module (package)"
Cohesion: 0.47
Nodes (6): lint-staged, *.{js,jsx,ts,tsx}, *.{json,md}, eslint --fix, prettier --config .prettierrc.json --write, prettier --config .prettierrc --write

### Community 39 - "Root Module (eslint.config)"
Cohesion: 0.40
Nodes (4): compat, __dirname, eslintConfig, __filename

### Community 40 - "UI Components (Components)"
Cohesion: 0.50
Nodes (4): Alert(), AlertDescription(), AlertTitle(), alertVariants

### Community 41 - "Validate Module"
Cohesion: 0.40
Nodes (3): TelegramBotInfo, TelegramSendResponse, TelegramUpdate

### Community 42 - "Root Module (package)"
Cohesion: 0.50
Nodes (3): name, private, version

## Knowledge Gaps
- **254 isolated node(s):** `printWidth`, `tabWidth`, `trailingComma`, `singleQuote`, `semi` (+249 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **70 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `cn()` connect `UI Components (Components)` to `UI Components (App)`, `UI Components (Components)`, `UI Components (Components)`, `UI Components (Components)`, `SVG Icons (Components)`, `UI Components (Components)`, `UI Components (Components)`, `UI Components (Components)`, `UI Components (Components)`, `Tech Badges (Components)`, `UI Components (Components)`, `UI Components (Components)`, `UI Components (Components)`, `UI Components (Components)`, `UI Components (Components)`, `UI Components (Components)`, `UI Components (Components)`, `UI Components (Components)`, `UI Components (Components)`, `UI Components (Components)`?**
  _High betweenness centrality (0.413) - this node is a cross-community bridge._
- **Why does `dependencies` connect `Root Module (package)` to `UI Components (Components)`, `Root Module (package)`, `Root Module (package)`, `Root Module (package)`, `Root Module (package)`, `Root Module (package)`, `Root Module (package)`, `Root Module (package)`, `Root Module (package)`, `Root Module (package)`, `Root Module (package)`, `Root Module (package)`, `Root Module (package)`, `Root Module (package)`, `Root Module (package)`, `Root Module (package)`, `Root Module (package)`, `Root Module (package)`, `Root Module (package)`, `Root Module (package)`, `Root Module (package)`, `Root Module (package)`, `Root Module (package)`, `Root Module (package)`, `Root Module (package)`, `Root Module (package)`, `Root Module (package)`, `Root Module (package)`, `Root Module (package)`, `Root Module (package)`, `Root Module (package)`, `Root Module (package)`, `Root Module (package)`, `Root Module (package)`, `Root Module (package)`, `Root Module (package)`, `Root Module (package)`, `Root Module (package)`, `Root Module (package)`, `Root Module (package)`, `Root Module (package)`, `Root Module (package)`, `Root Module (package)`, `Root Module (package)`, `Root Module (package)`, `Root Module (package)`, `Root Module (package)`, `Root Module (package)`, `Root Module (package)`, `Root Module (package)`, `Root Module (package)`, `Root Module (package)`, `Root Module (package)`, `Root Module (package)`, `Root Module (package)`, `Root Module (package)`, `Root Module (package)`, `Root Module (package)`, `Root Module (package)`?**
  _High betweenness centrality (0.291) - this node is a cross-community bridge._
- **Why does `react` connect `UI Components (Components)` to `UI Components (Components)`, `UI Components (Components)`, `UI Components (Components)`, `UI Components (Components)`, `UI Components (Components)`, `Root Module (package)`, `UI Components (Components)`?**
  _High betweenness centrality (0.267) - this node is a cross-community bridge._
- **What connects `printWidth`, `tabWidth`, `trailingComma` to the rest of the system?**
  _254 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `UI Components (App)` be split into smaller, more focused modules?**
  _Cohesion score 0.050888286660644384 - nodes in this community are weakly interconnected._
- **Should `UI Components (Components)` be split into smaller, more focused modules?**
  _Cohesion score 0.06127946127946128 - nodes in this community are weakly interconnected._
- **Should `UI Components (Components)` be split into smaller, more focused modules?**
  _Cohesion score 0.07053140096618357 - nodes in this community are weakly interconnected._