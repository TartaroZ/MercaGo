export function renderProfileView() {
  const root = document.createElement("section");
  root.className = "view view--full";

  root.innerHTML = `
    <section class="card">
      <h2 class="card__title">Mi perfil</h2>
      <p class="card__subtitle">Información del usuario</p>

      <div style="display:flex; gap:1.5rem; align-items:flex-start; margin-top:1rem;">
        
        <!-- Avatar -->
        <div style="
          width:90px;height:90px;border-radius:50%;
          background:#1f2937; display:flex;
          align-items:center; justify-content:center;
          font-size:2rem; color:#fff;">
          👤
        </div>

        <!-- Info -->
        <div style="flex:1; display:grid; gap:0.6rem;">
          <div>
            <strong>Nombre:</strong> Juan Pérez
          </div>
          <div>
            <strong>Usuario:</strong> @juanp
          </div>
          <div>
            <strong>Correo:</strong> juan@example.com
          </div>
        </div>
      </div>

      <div style="margin-top:1.5rem; display:flex; gap:0.5rem;">
        <button class="btn btn--primary">Editar perfil</button>
        <button class="btn btn--outline">Cerrar sesión</button>
      </div>
    </section>
  `;

  return root;
}
