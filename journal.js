// journal.js
document.addEventListener('DOMContentLoaded', () => {
    // Comprehensive journal entries with full content
    const journalEntries = [
        {
            id: 1,
            date: "27 march 2025",
            title: "on light and shadow",
            location: "copenhagen / malmö",
            excerpt: "The most compelling images live in the threshold—where light barely grazes the subject and shadow claims the rest. I've been chasing these liminal moments, exposing for the highlights and letting the shadows fall where they may...",
            fullContent: {
                introduction: "For the past three months, I've been documenting the Øresund region—the bridge, the coastline, the modernist architecture that punctuates both cities. What draws me back repeatedly is the quality of light during the 'blue hour' just after sunset, when the sky retains a deep cobalt and artificial light begins to emerge from windows.",
                body: "The challenge with photographing in these conditions is the extreme dynamic range. The sky might be reading at f/11 while the illuminated windows are at f/2.8. I've learned to expose for the highlights—letting the shadows fall to near-black—because that's where the mystery lives. A completely shadowed facade tells us nothing; one with just a hint of detail at the edges invites the viewer to complete the picture.",
                technicalNote: "All images in this series were shot on a Hasselblad 503CW with 80mm f/2.8 lens, using Ilford Delta 400 pushed to 800. The grain becomes more pronounced, which adds texture to the shadow areas. I develop in Pyrocat-HD for the extended tonal range.",
                reflection: "What I'm realizing is that these threshold images aren't really about the buildings at all. They're about anticipation—the moment just before something happens, or just after. A lit window suggests someone inside, a story unfolding. The bridge stretching into darkness implies departure. These are photographs about what we project onto empty spaces.",
                images: [
                    { src: "https://picsum.photos/600/450?grayscale&seed=light1", caption: "Øresund Bridge, 18:47" },
                    { src: "https://picsum.photos/600/450?grayscale&seed=light2", caption: "Malmö housing, dusk" }
                ],
                camera: "Hasselblad 503CW, 80mm f/2.8",
                film: "Ilford Delta 400 @ 800",
                year: "2025"
            }
        },
        {
            id: 2,
            date: "12 january 2025",
            title: "the geometry of waiting",
            location: "reykjavik / berlin",
            excerpt: "Empty spaces carry more narrative than occupied ones. A waiting room in Reykjavik, a train platform in Kyoto, an atrium in Berlin—all shot during off-hours. The absence of people emphasizes the architectural lines...",
            fullContent: {
                introduction: "This project began almost accidentally. I arrived at the Reykjavik bus terminal at 4am during a winter storm, and found myself alone in this vast, glass-walled space with the wind howling outside and fluorescent lights casting an eerie glow on empty benches. I made a few exposures and knew I had stumbled onto something.",
                body: "Over the following year, I sought out similar spaces—transportation hubs, hospital waiting areas, airport lounges—and photographed them during their quietest hours. The discipline required was considerable: 3am shoots, negotiating with security, waiting sometimes for hours for the light to shift. But the resulting images share a quality that occupied spaces never have: they become pure geometry, lines and volumes uncluttered by human narrative.",
                technicalNote: "For this series I switched to a Linhof Technikardan 4x5. The large format forces absolute deliberation—each exposure costs time and money, so I only release the shutter when every element in the frame is exactly where it should be. The front and rear movements allow me to control perspective in ways impossible with smaller formats.",
                reflection: "What fascinates me is how these spaces are designed for human occupation but photographed empty, they become almost brutalist sculptures. The benches become linear elements, the ticket counters become abstract forms. There's a melancholy to them, too—they're stages waiting for actors who never arrive.",
                images: [
                    { src: "https://picsum.photos/600/450?grayscale&seed=waiting1", caption: "Reykjavik terminal, 04:12" },
                    { src: "https://picsum.photos/600/450?grayscale&seed=waiting2", caption: "Berlin Hbf, 03:45" }
                ],
                camera: "Linhof Technikardan 4x5",
                film: "Kodak Tri-X 320",
                year: "2024"
            }
        },
        {
            id: 3,
            date: "5 november 2024",
            title: "medium format diary",
            location: "lofoten islands",
            excerpt: "Switching to the Hasselblad changed my pace. Each frame demands deliberation. The square format forces a different kind of composition—central subjects gain weight, negative space becomes active...",
            fullContent: {
                introduction: "I spent three weeks in the Lofoten Islands with only the Hasselblad and twenty rolls of film. No digital backup, no second camera. The constraint was liberating—I couldn't spray and pray, couldn't check the back of the camera, couldn't convince myself I'd 'fix it in post.'",
                body: "The square format initially felt restrictive after years of shooting 35mm. I kept wanting to crop to rectangle in my mind, to compose for edges that didn't exist. But gradually I began to see in squares—to place subjects centrally, to use the symmetry of the format, to let the corners become active participants rather than afterthoughts.",
                technicalNote: "The 500C/M with the 50mm Distagon became my primary combination. The wide angle on square format is surprising—it doesn't feel wide in the same way as on 35mm. Instead, it creates this immersive field where foreground and background have equal weight. I exposed everything at box speed and developed in Rodinal 1:50, which gives those sharp, crystalline highlights the arctic light demands.",
                reflection: "Looking at the contacts now, I'm struck by how the square format imposes a kind of stillness. Rectangles suggest movement, narrative, time passing. Squares are complete in themselves—they don't ask to be read left-to-right. They just are. This feels right for the Norwegian landscape, which doesn't narrate so much as it simply exists, massive and indifferent.",
                images: [
                    { src: "https://picsum.photos/600/450?grayscale&seed=lofoten1", caption: "Reine, morning" },
                    { src: "https://picsum.photos/600/450?grayscale&seed=lofoten2", caption: "Henningsvær" }
                ],
                camera: "Hasselblad 500C/M, 50mm Distagon",
                film: "Fomapan 100",
                year: "2024"
            }
        },
        {
            id: 4,
            date: "18 september 2024",
            title: "paler fire",
            location: "norwegian coast",
            excerpt: "A small series on lighthouse interiors along the norwegian coast. The challenge was balancing the blinding white exteriors with the intimate, dark winding stairs...",
            fullContent: {
                introduction: "The lighthouse at Lindesnes was my first. I'd driven past it dozens of times but never stopped. This time I did, and spent four hours exploring every level—from the engine room to the lantern. What I found surprised me: these industrial structures contain incredibly intimate spaces.",
                body: "The keepers' quarters are tiny, human-scaled rooms with low ceilings and small windows. The stairs are narrow, winding, almost medieval. And then you emerge into the lantern room, all glass and light, with a 360-degree view of the sea. The contrast is extreme—from womb-like darkness to expansive brightness—and photographing that transition became the project's focus.",
                technicalNote: "I used a Gitzo tripod with a center column that could extend horizontally, allowing me to position the camera in the center of stairwells and look straight up or down. Exposures ranged from 1/125th in the lantern to 4 minutes in the basement. The reciprocity failure with Tri-X at long exposures actually helped—it compressed the shadows in a way that feels appropriate for these spaces.",
                reflection: "These structures are obsolete now, all automated. But walking through them, you feel the ghosts of the keepers who climbed these stairs every four hours, year after year, in winter storms and summer calms. The images are trying to hold onto that presence—the human scale within the industrial machine.",
                images: [
                    { src: "https://picsum.photos/600/450?grayscale&seed=lighthouse1", caption: "Lindesnes stairwell" },
                    { src: "https://picsum.photos/600/450?grayscale&seed=lighthouse2", caption: "Lantern room, Ryvingen" }
                ],
                camera: "Mamiya 7 II, 65mm",
                film: "Kodak Tri-X 400",
                year: "2024"
            }
        },
        {
            id: 5,
            date: "3 june 2024",
            title: "archives: tokyo 2023",
            location: "tokyo, japan",
            excerpt: "Revisiting early work from Tokyo. I was drawn to the interplay of traditional and modernist structures. The golden hour there is brief but intense—shadows stretch long and contrast softens...",
            fullContent: {
                introduction: "A year later, I'm finally editing the Tokyo work. I shot nearly 80 rolls during six weeks there, and it's taken this long to gain enough distance to see what I actually made versus what I thought I was making.",
                body: "What emerges is a fascination with juxtaposition—a traditional machiya house reflected in a glass curtain wall, a Shinto shrine tucked between parking garages, the way morning light filters through the Expressway and fractures onto the street below. Tokyo doesn't preserve its past so much as it layers it, the new built literally on top of the old, and photography is uniquely suited to capturing those palimpsests.",
                technicalNote: "I carried two bodies—one with Tri-X, one with Portra 160. The color work felt important for the neon districts, but for the architectural studies, black and white clarified the forms. The 35mm Summicron was on the camera 80% of the time; it's the perfect focal length for Tokyo's compressed spaces.",
                reflection: "The image I keep returning to is of an elderly woman in traditional dress walking past a holographic advertisement in Shinjuku. I didn't make it—I was too slow—but it taught me what I was after: not document, but poetry. The collision of temporalities that defines contemporary Japan.",
                images: [
                    { src: "https://picsum.photos/600/450?grayscale&seed=tokyo1", caption: "Shinjuku morning" },
                    { src: "https://picsum.photos/600/450?grayscale&seed=tokyo2", caption: "Asakusa, 17:23" }
                ],
                camera: "Leica M6, 35mm Summicron",
                film: "Tri-X 400 / Portra 160",
                year: "2023"
            }
        },
        {
            id: 6,
            date: "15 april 2024",
            title: "printing notes",
            location: "paris studio",
            excerpt: "Moving to Hahnemühle FineArt Baryta for the upcoming exhibition. The surface adds depth to the shadows without losing detail. I've been proofing at 40x50cm—the scale begins to feel architectural itself...",
            fullContent: {
                introduction: "The upcoming show at Galerie Thaddaeus Ropac has forced me to confront the question of scale. These images were shot on medium and large format for a reason—they contain detail that rewards close looking—but how large is too large?",
                body: "I've been proofing at four sizes: 30x40cm, 40x50cm, 50x60cm, and 80x100cm. The smaller prints feel intimate, like books. The 80x100 prints are something else entirely—they become environments themselves, architectural elements in the gallery space. At that scale, the grain becomes visible, the film texture asserts itself, and the images cease to be windows and become objects.",
                technicalNote: "After testing half a dozen papers, I've settled on Hahnemühle FineArt Baryta for the exhibition prints. It has the surface quality of traditional darkroom paper—smooth, with deep blacks and bright whites—but with the archival stability of digital. For the lighthouse series, I'm using a slightly warm tone paper that echoes the aged quality of the spaces.",
                reflection: "Walter Benjamin wrote about the aura of the original artwork, how mechanical reproduction diminishes it. But these photographs have no original negative in the traditional sense—the 'original' is the first good print. Maybe the aura resides not in the object but in the attention we bring to it. A 80cm print demands attention in a way a screen never can.",
                images: [
                    { src: "https://picsum.photos/600/450?grayscale&seed=print1", caption: "Proofing at studio" },
                    { src: "https://picsum.photos/600/450?grayscale&seed=print2", caption: "Test strips" }
                ],
                camera: "n/a",
                film: "Hahnemühle FineArt Baryta",
                year: "2025"
            }
        }
    ];

    const journalGrid = document.getElementById('journalGrid');
    const modal = document.getElementById('journalModal');
    const modalContent = document.getElementById('modalContent');
    const closeBtn = document.querySelector('.close-modal');

    // Render journal entries
    function renderJournal() {
        if (!journalGrid) return;
        
        journalGrid.innerHTML = '';
        journalEntries.forEach((entry, index) => {
            const article = document.createElement('article');
            article.className = 'journal-entry fade-in';
            article.style.animationDelay = `${index * 0.1}s`;
            article.setAttribute('data-id', entry.id);
            
            article.innerHTML = `
                <div class="entry-header">
                    <span class="entry-date">${entry.date}</span>
                    <h2>${entry.title}</h2>
                </div>
                <p class="entry-excerpt">${entry.excerpt}</p>
                <span class="entry-read">→ read full entry</span>
            `;
            
            article.addEventListener('click', () => openJournalEntry(entry.id));
            journalGrid.appendChild(article);
        });
    }

    // Open modal with full journal entry
    function openJournalEntry(id) {
        const entry = journalEntries.find(e => e.id === id);
        if (!entry) return;

        const full = entry.fullContent;
        
        modalContent.innerHTML = `
            <div class="modal-journal-entry">
                <div class="entry-header">
                    <span class="entry-date">${entry.date}</span>
                    <h2>${entry.title}</h2>
                    <span class="entry-location">${entry.location}</span>
                </div>
                
                <div class="entry-full-content">
                    <div class="entry-section">
                        <h3>introduction</h3>
                        <p>${full.introduction}</p>
                    </div>
                    
                    <div class="entry-section">
                        <h3>field notes</h3>
                        <p>${full.body}</p>
                    </div>
                    
                    <div class="entry-section">
                        <h3>technical</h3>
                        <div class="technical-note">${full.technicalNote}</div>
                    </div>
                    
                    <div class="entry-section">
                        <h3>reflection</h3>
                        <p>${full.reflection}</p>
                    </div>
                    
                    <div class="entry-images">
                        ${full.images.map(img => `
                            <div class="entry-image">
                                <img src="${img.src}" alt="${img.caption}">
                                <div class="entry-image-caption">${img.caption}</div>
                            </div>
                        `).join('')}
                    </div>
                    
                    <div class="entry-metadata">
                        <span>camera: ${full.camera}</span>
                        <span>film: ${full.film}</span>
                        <span>year: ${full.year}</span>
                    </div>
                </div>
            </div>
        `;

        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }

    // Close modal
    function closeModal() {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }

    // Event listeners
    if (closeBtn) {
        closeBtn.addEventListener('click', closeModal);
    }

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Handle active nav state
    const currentPage = window.location.pathname.split('/').pop() || 'journal.html';
    document.querySelectorAll('.nav-links a').forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage) {
            link.classList.add('active');
        }
    });

    // Initialize
    renderJournal();
});