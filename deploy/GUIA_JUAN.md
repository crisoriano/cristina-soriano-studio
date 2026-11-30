# Portfolio de Cristina · Guía de instalación en el servidor de Juan

Hola Juan 👋 Esto se hace **una sola vez**. Después, cada cambio que Cristina suba
a GitHub se publica solo: GitHub Actions construye la imagen
`ghcr.io/crisoriano/cristina-soriano-studio` y Watchtower la actualiza en tu
servidor (como mucho, 5 minutos después).

**Qué es:** una web **estática** (HTML, CSS y JS ya generados) servida por
**nginx sin privilegios**. No tiene base de datos, ni `.env`, ni contraseñas.

**Qué se instala:** dos contenedores con el prefijo `portfolio-`:
- `portfolio-web`: nginx con la web (puerto interno 8080).
- `portfolio-watchtower`: limitado al *scope* `portfolio`, así que **no toca
  Capse Carpfishing ni el blog Mystina**.

**Dirección final:** `https://portfolio.mystina.blog`

---

## 1. Acceso a la imagen

El repositorio es público. Para que tu servidor pueda descargar la imagen sin
iniciar sesión, Cristina hace pública la imagen una vez: GitHub → su perfil →
**Packages** → `cristina-soriano-studio` → **Package settings** → **Change
visibility** → **Public**.

> La imagen se construye para `linux/amd64`. Si tu servidor es ARM, avisa y se
> añade esa plataforma al workflow.

## 2. Arrancar el portfolio

```bash
mkdir -p ~/portfolio && cd ~/portfolio
# copia aquí deploy/docker-compose.yml del repositorio
docker compose up -d
docker compose ps            # portfolio-web debe aparecer como "healthy"
curl -I http://127.0.0.1:3020   # debe devolver 200
```

Si el puerto 3020 está ocupado, arranca con otro puerto:
`PUERTO_WEB=3030 docker compose up -d`.

## 3. Dominio en Cloudflare (si `mystina.blog` aún no está en tu Cloudflare)

Este paso es común con el blog: si ya lo hiciste para Mystina, sáltalo.

1. **Antes de nada:** Cristina revisa en Arsys los registros DNS actuales de
   `mystina.blog` y los apunta, sobre todo si hay correo (MX) o verificaciones
   (TXT). Comprueba en Cloudflare que se han importado todos.
2. En Cloudflare: **Add a site** → `mystina.blog` → plan **Free**.
3. Pásale a Cristina los dos *nameservers* y ella los cambia en Arsys.
4. Espera a que Cloudflare marque el dominio como **Active**.

## 4. Ruta en tu Cloudflare Tunnel

Añade el *public hostname* **`portfolio.mystina.blog`** a tu túnel. El destino
depende de dónde corre `cloudflared`:

- **`cloudflared` en un contenedor** (como en Capse): conéctalo a la red del
  portfolio y apunta al nombre del contenedor.
  ```bash
  docker network connect portfolio_default <nombre-de-tu-contenedor-cloudflared>
  ```
  Destino: `http://portfolio-web:8080`.
  Para que no se pierda al recrear tu contenedor, añade la red como `external`
  en tu `docker-compose`:
  ```yaml
  services:
    cloudflared:
      networks: [default, portfolio]
  networks:
    portfolio:
      external: true
      name: portfolio_default
  ```
- **`cloudflared` instalado directamente en el sistema:** destino `http://127.0.0.1:3020`.

## 5. Comprobar

- `https://portfolio.mystina.blog` muestra la portada con el nombre de Cristina.
- Al compartir el enlace en LinkedIn o WhatsApp aparece la imagen de vista previa.
- `https://portfolio.mystina.blog/CV_Cristina_Soriano_Gonzalez.pdf` descarga el CV.

## Si algo falla

```bash
docker compose logs web          # registro de nginx
docker compose logs watchtower   # ¿ha encontrado la imagen nueva?
docker compose pull && docker compose up -d   # forzar actualización manual
```

¡Gracias! 🙏
