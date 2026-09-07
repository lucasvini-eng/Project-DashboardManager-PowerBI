// Dashboards Database Configuration
        const DASHBOARDS = [
             { 
                id: 'RH', 
                name: 'Gestão de Pessoas', 
                category: 'RH',
                icon: 'ph-users-three',
                description: 'Análise estratégica de indicadores de RH, quadro de colaboradores, admissões, desligamentos, absenteísmo, turnover e perfil da força de trabalho.',
                tags: ['RH', 'People Analytics', 'Power BI'],
                url: 'https://app.powerbi.com/view?r=eyJrIjoiOTcwMzZjNGItMDMxMC00MzkwLTkxOWEtM2U3NmQ4MGVkODY5IiwidCI6IjY1OWNlMmI4LTA3MTQtNDE5OC04YzM4LWRjOWI2MGFhYmI1NyJ9' 
                },
            { 
                id: 'Marketing', 
                name: 'Marketing & Performance', 
                category: 'Comercial',
                icon: 'ph-megaphone',
                description: 'Análise de campanhas digitais, aquisição de leads, CAC, ROAS e funil de conversão.',
                tags: ['Marketing', 'Google Ads', 'DAX', 'Performance'],
                url: 'https://app.powerbi.com/view?r=eyJrIjoiOTg5MmNmMWQtMWNhMy00ODY0LThjNjQtY2M1OTM0ZjIwMmE5IiwidCI6IjY1OWNlMmI4LTA3MTQtNDE5OC04YzM4LWRjOWI2MGFhYmI1NyJ9' 
            },
            { 
                id: 'Comercial', 
                name: 'Gestão Comercial', 
                category: 'Vendas',
                icon: 'ph-chart-line-up',
                description: 'Acompanhamento de metas, faturamento por região, ticket médio e pipeline de vendas.',
                tags: ['Vendas', 'Pipeline', 'KPIs', 'Faturamento'],
                url: 'https://app.powerbi.com/view?r=eyJrIjoiMGE5NTI3NzEtNGM0MS00NjNkLTlkNjktZjMwN2FmMDc1MzcyIiwidCI6IjY1OWNlMmI4LTA3MTQtNDE5OC04YzM4LWRjOWI2MGFhYmI1NyJ9' 
            }
        ];

        let activeDashboardId = DASHBOARDS[0].id;

        function toggleSidebar(show) {
            const sidebar = document.getElementById('sidebar');
            const backdrop = document.getElementById('sidebar-backdrop');
            
            if (show === undefined) {
                sidebar.classList.toggle('-translate-x-full');
                backdrop.classList.toggle('hidden');
            } else if (show) {
                sidebar.classList.remove('-translate-x-full');
                backdrop.classList.remove('hidden');
            } else {
                sidebar.classList.add('-translate-x-full');
                backdrop.classList.add('hidden');
            }
        }

        // Show/Hide Iframe Skeleton Loader
        function showIframeLoader() {
            const loader = document.getElementById('iframe-loader');
            const iframe = document.getElementById('dashboard-iframe');
            loader.classList.remove('hidden');
            iframe.classList.add('opacity-0');
        }

        function hideIframeLoader() {
            const loader = document.getElementById('iframe-loader');
            const iframe = document.getElementById('dashboard-iframe');
            loader.classList.add('hidden');
            iframe.classList.remove('opacity-0');
        }

        function loadDashboard(id) {
            const dash = DASHBOARDS.find(d => d.id === id);
            if (!dash) return;

            activeDashboardId = id;
            showIframeLoader();

            // Update iframe source
            const iframe = document.getElementById('dashboard-iframe');
            iframe.src = dash.url;

            // Update Header Information
            document.getElementById('active-dash-title').innerText = dash.name;
            document.getElementById('active-dash-desc').innerText = dash.description;
            document.getElementById('active-dash-category').innerText = dash.category;
            document.getElementById('active-dash-icon').innerHTML = `<i class="ph ${dash.icon}"></i>`;
            document.getElementById('external-link-btn').href = dash.url;

            // Update Tag Badges
            const tagsContainer = document.getElementById('active-dash-tags');
            tagsContainer.innerHTML = dash.tags.map(tag => 
                `<span class="px-2 py-0.5 rounded-md text-[10px] font-mono bg-dark-card border border-dark-border text-slate-300">#${tag}</span>`
            ).join('');

            // Update Active Link UI State
            document.querySelectorAll('.nav-dash-item').forEach(el => {
                el.classList.remove('bg-brand-500/15', 'border-brand-500', 'text-white');
                el.classList.add('bg-transparent', 'border-transparent', 'text-slate-400');
            });

            const activeEl = document.getElementById(`link-${id}`);
            if (activeEl) {
                activeEl.classList.remove('bg-transparent', 'border-transparent', 'text-slate-400');
                activeEl.classList.add('bg-brand-500/15', 'border-brand-500', 'text-white');
            }

            // Close mobile sidebar if open
            if (window.innerWidth < 1024) {
                toggleSidebar(false);
            }
        }

        // Reload current dashboard iframe
        function reloadDashboard() {
            showIframeLoader();
            const iframe = document.getElementById('dashboard-iframe');
            iframe.src = iframe.src;
        }

        // Fullscreen Toggle Feature
        function toggleFullscreen() {
            const wrapper = document.getElementById('iframe-wrapper');
            if (!document.fullscreenElement) {
                if (wrapper.requestFullscreen) {
                    wrapper.requestFullscreen();
                } else if (wrapper.webkitRequestFullscreen) {
                    wrapper.webkitRequestFullscreen();
                }
            } else {
                if (document.exitFullscreen) {
                    document.exitFullscreen();
                }
            }
        }

        // Filter Dashboards by Search Term
        function filterDashboards() {
            const query = document.getElementById('search-input').value.toLowerCase().trim();
            const container = document.getElementById('dashboard-links');
            
            const filtered = DASHBOARDS.filter(dash => {
                return dash.name.toLowerCase().includes(query) ||
                       dash.category.toLowerCase().includes(query) ||
                       dash.tags.some(t => t.toLowerCase().includes(query));
            });

            renderDashboardLinks(filtered);
        }

        // Render Sidebar Navigation Links
        function renderDashboardLinks(list) {
            const container = document.getElementById('dashboard-links');
            document.getElementById('dashboard-count-badge').innerText = list.length;
            container.innerHTML = '';

            if (list.length === 0) {
                container.innerHTML = `
                    <div class="text-center py-8 text-slate-500 text-xs">
                        <i class="ph ph-magnifying-glass text-2xl mb-1 block"></i>
                        Nenhum relatório encontrado.
                    </div>
                `;
                return;
            }

            list.forEach(dash => {
                const isActive = dash.id === activeDashboardId;
                const link = document.createElement('button');
                link.id = `link-${dash.id}`;
                link.onclick = () => loadDashboard(dash.id);
                link.className = `nav-dash-item w-full flex items-center justify-between p-3 rounded-xl border transition-all text-left group ${
                    isActive 
                    ? 'bg-brand-500/15 border-brand-500 text-white font-semibold' 
                    : 'bg-transparent border-transparent text-slate-400 hover:bg-dark-hover hover:text-slate-200'
                }`;

                link.innerHTML = `
                    <div class="flex items-center gap-3 min-w-0">
                        <div class="w-8 h-8 rounded-lg bg-dark-card border border-dark-border flex items-center justify-center text-brand-400 group-hover:border-brand-500/40 transition-colors shrink-0">
                            <i class="ph ${dash.icon} text-base"></i>
                        </div>
                        <div class="min-w-0 flex-1">
                            <div class="text-xs truncate font-medium">${dash.name}</div>
                            <div class="text-[10px] text-slate-500 truncate">${dash.category}</div>
                        </div>
                    </div>
                    <i class="ph ph-caret-right text-xs opacity-0 group-hover:opacity-100 transition-opacity text-brand-400"></i>
                `;

                container.appendChild(link);
            });
        }

        // Toast Notification Function
        function copyToClipboard(text, message) {
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(text);
            } else {
                const input = document.createElement('input');
                input.value = text;
                document.body.appendChild(input);
                input.select();
                document.execCommand('copy');
                document.body.removeChild(input);
            }

            showToast(message);
        }

        function showToast(msg) {
            const toast = document.getElementById('toast');
            document.getElementById('toast-message').innerText = msg;
            toast.classList.remove('translate-y-20', 'opacity-0');
            
            setTimeout(() => {
                toast.classList.add('translate-y-20', 'opacity-0');
            }, 3000);
        }

        // Initialize Application
        window.addEventListener('DOMContentLoaded', () => {
            renderDashboardLinks(DASHBOARDS);
            loadDashboard(DASHBOARDS[0].id);
        });
