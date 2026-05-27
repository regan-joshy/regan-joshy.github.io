document.addEventListener("DOMContentLoaded", () => {
    // Initialize Lucide Icons
    lucide.createIcons();

    // ==========================================================================
    // MATRIX CODE RAIN ANIMATION
    // ==========================================================================
    const canvas = document.getElementById("matrix-canvas");
    const ctx = canvas.getContext("2d");

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Matrix characters: Binary + Hex + Alpha
    const alphabet = "0123456789ABCDEF01";
    const fontSize = 14;
    const columns = Math.floor(width / fontSize);

    // Drop tracking array
    const rainDrops = Array(columns).fill(1);

    // Default Matrix Theme color (Matches Cyan theme initially)
    let matrixColor = "#00f0ff";

    const drawMatrix = () => {
        // Semi-transparent black block to produce drop tails
        ctx.fillStyle = "rgba(3, 4, 11, 0.05)";
        ctx.fillRect(0, 0, width, height);

        ctx.fillStyle = matrixColor;
        ctx.font = fontSize + "px monospace";

        for (let i = 0; i < rainDrops.length; i++) {
            const text = alphabet.charAt(Math.floor(Math.random() * alphabet.length));
            const x = i * fontSize;
            const y = rainDrops[i] * fontSize;

            ctx.fillText(text, x, y);

            if (y > height && Math.random() > 0.975) {
                rainDrops[i] = 0;
            }
            rainDrops[i]++;
        }
    };

    // Render loop
    let matrixInterval = setInterval(drawMatrix, 33);

    // Handle Window Resize
    window.addEventListener("resize", () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
        const newCols = Math.floor(width / fontSize);
        while (rainDrops.length < newCols) {
            rainDrops.push(1);
        }
    });


    // ==========================================================================
    // HERO TYPING EFFECT
    // ==========================================================================
    const typingText = document.getElementById("typing-text");
    const professions = [
        "MCA Cybersecurity Student",
        "Ethical Hacking Enthusiast",
        "Penetration Testing Learner",
        "Network Security Specialist"
    ];
    
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    const typeEffect = () => {
        const currentText = professions[textIndex];
        
        if (isDeleting) {
            typingText.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50; // Deleting is faster
        } else {
            typingText.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100; // Normal typing
        }

        // Full word typed
        if (!isDeleting && charIndex === currentText.length) {
            isDeleting = true;
            typingSpeed = 1500; // Wait before deleting
        } 
        // Word cleared
        else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % professions.length;
            typingSpeed = 500; // Small break before typing next
        }

        setTimeout(typeEffect, typingSpeed);
    };

    // Trigger typing loop
    setTimeout(typeEffect, 1000);


    // ==========================================================================
    // RESPONSIVE MENU MOBILE TOGGLE
    // ==========================================================================
    const mobileToggle = document.getElementById("mobile-toggle");
    const navMenu = document.getElementById("nav-menu");
    const iconMenu = mobileToggle.querySelector(".icon-menu");
    const iconClose = mobileToggle.querySelector(".icon-close");

    mobileToggle.addEventListener("click", () => {
        navMenu.classList.toggle("open");
        iconMenu.classList.toggle("hidden");
        iconClose.classList.toggle("hidden");
    });

    // Close menu when clicking nav links
    const navLinks = document.querySelectorAll(".nav-link");
    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            navMenu.classList.remove("open");
            iconMenu.classList.remove("hidden");
            iconClose.classList.add("hidden");
        });
    });

    // Scrolled header background opacity
    const navbar = document.getElementById("navbar");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    });


    // ==========================================================================
    // INTERSECTION OBSERVER SCROLL REVEALS
    // ==========================================================================
    // Assign reveal classes to sections and cards automatically
    const revealTargets = document.querySelectorAll(".glass-card, .timeline-item, .terminal-card, .section-header, .about-graphic");
    revealTargets.forEach(target => target.classList.add("reveal"));

    const observerOptions = {
        root: null,
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                observer.unobserve(entry.target);
            }
        });
    };

    const revealObserver = new IntersectionObserver(revealCallback, observerOptions);
    revealTargets.forEach(target => revealObserver.observe(target));


    // ==========================================================================
    // PROJECT SIMULATORS
    // ==========================================================================
    
    // 1. NMAP SIMULATOR
    const btnNmapSim = document.getElementById("btn-nmap-sim");
    const nmapOutput = document.getElementById("nmap-sim-output");
    const nmapText = document.getElementById("nmap-sim-text");
    const closeNmapSim = document.getElementById("close-nmap-sim");

    const nmapLogLines = [
        "Starting Nmap 7.94 ( https://nmap.org ) at 2026-05-27 13:48 DST",
        "Initiating ARP Ping Scan at 13:48",
        "Scanning 192.168.1.104 [1 port]",
        "Completed ARP Ping Scan at 13:48, 0.05s elapsed (1 total hosts)",
        "Initiating Parallel DNS resolution of 1 host. at 13:48",
        "Completed DNS resolution of 1 host. at 13:48, 0.01s elapsed",
        "Initiating SYN Stealth Scan at 13:48",
        "Scanning target.local (192.168.1.104) [1000 ports]",
        "Discovered open port 22/tcp on 192.168.1.104",
        "Discovered open port 80/tcp on 192.168.1.104",
        "Discovered open port 443/tcp on 192.168.1.104",
        "Discovered open port 3306/tcp on 192.168.1.104",
        "Completed SYN Stealth Scan at 13:48, 1.12s elapsed (1000 total ports)",
        "Initiating Service scan at 13:48",
        "Scanning 4 services on target.local (192.168.1.104)",
        "Completed Service scan at 13:48, 4.02s elapsed (4 services on 1 host)",
        "Nmap scan report for target.local (192.168.1.104)",
        "Host is up (0.0021s latency).",
        "Not shown: 996 closed tcp ports (reset)",
        "PORT     STATE SERVICE  VERSION",
        "22/tcp   open  ssh      OpenSSH 8.9p1 Ubuntu (Ubuntu Linux; Protocol 2.0)",
        "80/tcp   open  http     nginx 1.18.0",
        "443/tcp  open  ssl/http nginx 1.18.0",
        "3306/tcp open  mysql    MySQL 8.0.35-0ubuntu0.22.04.1",
        "MAC Address: 00:0C:29:43:2D:E2 (VMware)",
        "\n[!] VULNERABILITY ALERT: MySQL 8.0.35 allows anonymous handshakes on local socket.",
        "Nmap done: 1 IP address (1 host up) scanned in 5.34 seconds"
    ];

    let nmapTimer = null;

    btnNmapSim.addEventListener("click", () => {
        nmapOutput.classList.remove("hidden");
        nmapText.textContent = "";
        
        if (nmapTimer) clearInterval(nmapTimer);

        let idx = 0;
        nmapTimer = setInterval(() => {
            if (idx < nmapLogLines.length) {
                nmapText.textContent += nmapLogLines[idx] + "\n";
                nmapOutput.querySelector(".sim-content").scrollTop = nmapOutput.querySelector(".sim-content").scrollHeight;
                idx++;
            } else {
                clearInterval(nmapTimer);
            }
        }, 150);
    });

    closeNmapSim.addEventListener("click", () => {
        nmapOutput.classList.add("hidden");
        if (nmapTimer) clearInterval(nmapTimer);
    });


    // 2. WIRESHARK / PACKET SIMULATOR
    const btnWiresharkSim = document.getElementById("btn-wireshark-sim");
    const wiresharkOutput = document.getElementById("wireshark-sim-output");
    const wiresharkText = document.getElementById("wireshark-sim-text");
    const closeWiresharkSim = document.getElementById("close-wireshark-sim");
    const filterBadges = document.querySelectorAll(".filter-badge");

    const packetsRaw = [
        { time: "0.000", proto: "TCP", info: "54321 → 443 [SYN] Seq=0 Win=64240 Len=0 MSS=1460", type: "tcp" },
        { time: "0.012", proto: "TCP", info: "443 → 54321 [SYN, ACK] Seq=0 Ack=1 Win=28960 Len=0", type: "tcp" },
        { time: "0.013", proto: "TCP", info: "54321 → 443 [ACK] Seq=1 Ack=1 Win=64240 Len=0", type: "tcp" },
        { time: "0.150", proto: "DNS", info: "Standard query 0x12a3 A regan-joshy.github.io", type: "dns" },
        { time: "0.174", proto: "DNS", info: "Standard query response 0x12a3 A 185.199.108.153", type: "dns" },
        { time: "0.220", proto: "HTTP", info: "GET /index.html HTTP/1.1 (host: regan-joshy.github.io)", type: "http" },
        { time: "0.235", proto: "TCP", info: "185.199.108.153 → 192.168.1.104 [ACK] Seq=1 Ack=250 Win=31200", type: "tcp" },
        { time: "0.310", proto: "HTTP", info: "HTTP/1.1 200 OK (text/html)", type: "http" },
        { time: "0.450", proto: "TCP", info: "54321 → 443 [FIN, ACK] Seq=250 Ack=1200 Win=63040", type: "tcp" },
        { time: "0.465", proto: "DNS", info: "Standard query 0x9b4f AAAA google.com", type: "dns" },
        { time: "0.490", proto: "DNS", info: "Standard query response 0x9b4f AAAA 2607:f8b0:4005:805::200e", type: "dns" },
        { time: "0.510", proto: "TCP", info: "443 → 54321 [FIN, ACK] Seq=1200 Ack=251 Win=30200", type: "tcp" }
    ];

    let activeFilter = "all";

    const renderPackets = () => {
        wiresharkText.innerHTML = "";
        packetsRaw.forEach(pkt => {
            if (activeFilter === "all" || pkt.type === activeFilter) {
                const row = document.createElement("div");
                row.className = "packet-row";
                row.innerHTML = `
                    <span class="packet-time">${pkt.time}</span>
                    <span class="packet-proto ${pkt.type}">${pkt.proto}</span>
                    <span class="packet-info">${pkt.info}</span>
                `;
                wiresharkText.appendChild(row);
            }
        });
    };

    btnWiresharkSim.addEventListener("click", () => {
        wiresharkOutput.classList.remove("hidden");
        renderPackets();
    });

    closeWiresharkSim.addEventListener("click", () => {
        wiresharkOutput.classList.add("hidden");
    });

    filterBadges.forEach(badge => {
        badge.addEventListener("click", (e) => {
            filterBadges.forEach(b => b.classList.remove("active"));
            e.target.classList.add("active");
            activeFilter = e.target.getAttribute("data-filter");
            renderPackets();
        });
    });


    // ==========================================================================
    // INTERACTIVE CLI TERMINAL CONSOLE
    // ==========================================================================
    const cliInput = document.getElementById("cli-input");
    const cliOutput = document.getElementById("cli-output");

    // Command parser
    cliInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
            const cmd = cliInput.value.trim().toLowerCase();
            cliInput.value = "";
            
            // Print user command to terminal history
            printCliLine(`visitor@sec-port:~$ ${cmd}`, "text-primary");

            if (cmd === "") return;

            processCommand(cmd);
        }
    });

    const printCliLine = (text, className = "") => {
        const line = document.createElement("div");
        line.className = `cli-line ${className}`;
        line.innerHTML = text;
        cliOutput.appendChild(line);
        // Scroll terminal to bottom
        cliOutput.scrollTop = cliOutput.scrollHeight;
    };

    const processCommand = (command) => {
        const parts = command.split(" ");
        const baseCmd = parts[0];
        const arg = parts.slice(1).join(" ");

        switch (baseCmd) {
            case "help":
                printCliLine("Available terminal protocols:");
                printCliLine("  <span class='text-green'>about</span>         Display bio profile data");
                printCliLine("  <span class='text-green'>skills</span>        Print capabilities with security ratings");
                printCliLine("  <span class='text-green'>projects</span>      List active system engineering projects");
                printCliLine("  <span class='text-green'>contact</span>       Print encrypted comm vectors (links)");
                printCliLine("  <span class='text-green'>theme [color]</span> Adjust UI color scheme (green, cyan, purple, yellow)");
                printCliLine("  <span class='text-green'>clear</span>         Wipe stdout log entries");
                break;

            case "about":
                printCliLine("BIOMETRIC REPORT - REGAN JOSHY:");
                printCliLine("MCA Cybersecurity student specializing in identifying threat patterns, analyzing open vulnerabilities, and deploying perimeter security infrastructure.");
                break;

            case "skills":
                printCliLine("INTELLIGENCE DECK - SECURITY RATING:");
                printCliLine("Python             [==============      ] 70%");
                printCliLine("Kali Linux         [================    ] 80%");
                printCliLine("Nmap / Wireshark   [===============     ] 75%");
                printCliLine("Java / C++         [============        ] 60%");
                printCliLine("Network Security   [==============      ] 70%");
                break;

            case "projects":
                printCliLine("ACTIVE REPOSITORIES:");
                printCliLine("1. Vulnerability Assessment: Nmap network sandbox scan & threat reports.");
                printCliLine("2. Wireshark sniffer analysis: Hex data logging and ARP tracking.");
                break;

            case "contact":
                printCliLine("COMMUNICATION ENCRYPTED CHANNELS:");
                printCliLine("Email:     <a href='mailto:reganjoshy8@gmail.com' class='text-cyan'>reganjoshy8@gmail.com</a>");
                printCliLine("GitHub:    <a href='https://github.com/regan-joshy' target='_blank' class='text-cyan'>github.com/regan-joshy</a>");
                printCliLine("LinkedIn:  <a href='https://www.linkedin.com/in/reganjoshy' target='_blank' class='text-cyan'>linkedin.com/in/reganjoshy</a>");
                break;

            case "clear":
                cliOutput.innerHTML = "";
                break;

            case "theme":
                if (!arg) {
                    printCliLine("Error: Color parameter required. Try 'theme green', 'theme cyan', etc.", "text-purple");
                    break;
                }
                
                const root = document.documentElement;
                if (arg === "green") {
                    root.style.setProperty("--neon-cyan", "#00ff66");
                    root.style.setProperty("--border-color", "rgba(0, 255, 102, 0.15)");
                    matrixColor = "#00ff66";
                    printCliLine("SYSTEM WARNING: Theme configured to OFFENSIVE GREEN.", "text-green");
                } else if (arg === "cyan") {
                    root.style.setProperty("--neon-cyan", "#00f0ff");
                    root.style.setProperty("--border-color", "rgba(0, 240, 255, 0.15)");
                    matrixColor = "#00f0ff";
                    printCliLine("SYSTEM WARNING: Theme configured to DEFENSIVE CYAN.", "text-cyan");
                } else if (arg === "purple") {
                    root.style.setProperty("--neon-cyan", "#bd00ff");
                    root.style.setProperty("--border-color", "rgba(189, 0, 255, 0.15)");
                    matrixColor = "#bd00ff";
                    printCliLine("SYSTEM WARNING: Theme configured to COMPROMISE PURPLE.", "text-purple");
                } else if (arg === "yellow") {
                    root.style.setProperty("--neon-cyan", "#ffb700");
                    root.style.setProperty("--border-color", "rgba(255, 183, 0, 0.15)");
                    matrixColor = "#ffb700";
                    printCliLine("SYSTEM WARNING: Theme configured to CAUTION YELLOW.", "text-purple");
                } else {
                    printCliLine(`Error: Theme '${arg}' unrecognized. Try green, cyan, purple, or yellow.`, "text-purple");
                }
                break;

            default:
                printCliLine(`Command not found: '${command}'. Type 'help' for command library.`, "text-purple");
        }
    };
});
