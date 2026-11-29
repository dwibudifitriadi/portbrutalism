const username = 'dwibudifitriadi';
const repoList = document.getElementById('repoList');

async function fetchRecentRepos() {
    repoList.classList.add('d-flex', 'flex-column', 'gap-3');
    repoList.innerHTML = `<p class="small text-muted mb-0">Loading repositories...</p>`;

    try {
        const response = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=3`);
        if (!response.ok) throw new Error('Failed to fetch repositories');

        const repos = await response.json();
        repoList.innerHTML = '';

        repos.forEach(repo => {
            const repoCard = document.createElement('div');
            repoCard.className = 'mini-card d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center gap-3';

            const languageTag = repo.language
                ? `<span class="mini-tag">${repo.language}</span>`
                : '';

            const starTag = repo.stargazers_count > 0
                ? `<span class="mini-tag"><i class="fa-solid fa-star text-warning me-1"></i>${repo.stargazers_count}</span>`
                : '';

            repoCard.innerHTML = `
                <div class="d-flex align-items-start gap-3">
                    <span class="mini-icon flex-shrink-0 mt-1">
                        <i class="fa-brands fa-github"></i>
                    </span>
                    <div>
                        <div class="d-flex flex-wrap align-items-center gap-2 mb-1">
                            <h6 class="fw-bold mb-0">${repo.name}</h6>
                            ${languageTag}
                            ${starTag}
                        </div>
                        <p class="small text-muted mb-0">${repo.description || 'No description'}</p>
                    </div>
                </div>
                <a href="${repo.html_url}" target="_blank" rel="noopener noreferrer" class="btn btn-accent btn-sm text-nowrap flex-shrink-0 align-self-end align-self-sm-center">
                    Lihat <i class="ms-1 fa-solid fa-arrow-right"></i>
                </a>
            `;

            repoList.appendChild(repoCard);
        });
    } catch (err) {
        console.error('Error fetching repos:', err);
        repoList.innerHTML = `<p class="small text-muted mb-0">Failed to load repositories 😢</p>`;
    }
}

fetchRecentRepos();
