const filterButtons = Array.from(document.querySelectorAll("[data-filter]"));
const projectRows = Array.from(document.querySelectorAll("[data-tags]"));
const projectSearch = document.querySelector("#project-search");
const projectCount = document.querySelector(".project-count");
const emptyState = document.querySelector(".empty-state");

let activeFilter = "all";

function normalize(value) {
    return String(value || "").trim().toLowerCase();
}

function tokenize(value) {
    return (normalize(value).match(/[a-z0-9#+]+(?:\.[a-z0-9#+]+)*/g) || []);
}

function updateProjects() {
    const query = tokenize(projectSearch?.value).filter(Boolean);
    let visibleCount = 0;

    projectRows.forEach((row) => {
        const tagList = normalize(row.dataset.tags).split(/\s+/).filter(Boolean);
        const textTokens = tokenize(row.textContent);
        const matchesFilter = activeFilter === "all" || tagList.includes(activeFilter);
        const matchesSearch = query.every((term) => tagList.includes(term) || textTokens.includes(term));
        const isVisible = matchesFilter && matchesSearch;

        row.hidden = !isVisible;
        if (isVisible) {
            visibleCount += 1;
        }
    });

    if (projectCount) {
        projectCount.textContent = `${visibleCount} shown`;
    }

    if (emptyState) {
        emptyState.hidden = visibleCount !== 0;
    }
}

filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        activeFilter = normalize(button.dataset.filter) || "all";

        filterButtons.forEach((item) => {
            const isActive = item === button;
            item.classList.toggle("is-active", isActive);
            item.setAttribute("aria-pressed", String(isActive));
        });

        updateProjects();
    });
});

projectSearch?.addEventListener("input", updateProjects);
updateProjects();

// Keep MP4 links usable without JavaScript and only load a video on request.
const demoDialog = document.querySelector(".demo-dialog");
if (demoDialog?.showModal) {
    const player = demoDialog.querySelector("video");
    const heading = demoDialog.querySelector("h2");
    const description = demoDialog.querySelector("#demo-description");

    document.querySelectorAll("[data-demo]").forEach((link) => {
        link.setAttribute("aria-haspopup", "dialog");
        link.addEventListener("click", (event) => {
            if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            heading.textContent = link.closest("article").querySelector("h3").textContent;
            description.textContent = link.dataset.description;
            player.src = link.href;
            demoDialog.showModal();
            // The native controls remain available if automatic playback is blocked.
            player.play().catch(() => {});
        });
    });

    demoDialog.querySelector("button").addEventListener("click", () => demoDialog.close());
    demoDialog.addEventListener("close", () => {
        player.pause();
        player.removeAttribute("src");
        player.load();
    });
}
