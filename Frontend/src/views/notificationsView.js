export function renderNotificationsView() {
  const root = document.createElement("section");
  root.className = "view view--full";

  root.innerHTML = `
    <section class="card">
      <h2 class="card__title">Notificaciones</h2>
      <p class="card__subtitle">Aquí verás alertas importantes, avisos y actividad reciente.</p>

      <ul class="list" style="margin-top:1rem;">

        <li class="list-item">
          <div>
            <div class="list-item__main">Nuevo comentario en tu publicación</div>
            <div class="list-item__meta">Hace 2 horas</div>
          </div>
        </li>

        <li class="list-item">
          <div>
            <div class="list-item__main">Una tienda cercana publicó una promoción</div>
            <div class="list-item__meta">Ayer</div>
          </div>
        </li>

        <li class="list-item">
          <div>
            <div class="list-item__main">Tu perfil fue actualizado</div>
            <div class="list-item__meta">Hace 3 días</div>
          </div>
        </li>

      </ul>
    </section>
  `;

  return root;
}
