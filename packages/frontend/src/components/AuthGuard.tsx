import { useLocation, useNavigate } from '@solidjs/router';
import { Show, createEffect, createSignal, type ParentComponent } from 'solid-js';
import { authClient } from '../services/auth-client.js';
import { buildLoginRedirect } from '../services/auth-redirects.js';
import { loadPlan } from '../services/plan-store.js';

const AuthGuard: ParentComponent = (props) => {
  const session = authClient.useSession();
  const navigate = useNavigate();
  const location = useLocation();
  const [planChecked, setPlanChecked] = createSignal(false);

  // Start the plan lookup now, in parallel with the session probe: it only
  // needs the cookie jar. The effect below awaits the same in-flight promise,
  // so the two serial round trips before first paint become one. Signed-out
  // visitors get a 401 that loadPlan neither caches nor surfaces.
  void loadPlan();

  createEffect(() => {
    const s = session();
    if (s.isPending) return;
    if (!s.data) {
      navigate(buildLoginRedirect(location.pathname, location.search), { replace: true });
      return;
    }
    // Resolve the plan store before rendering any page — downstream consumers
    // (range locks) read it synchronously. loadPlan never rejects (fail-open)
    // and costs one indexed query.
    void loadPlan().then(() => setPlanChecked(true));
  });

  return (
    <Show
      when={!session().isPending && session().data && planChecked()}
      fallback={
        <div class="auth-layout">
          <div class="auth-card" style="text-align: center;">
            <div class="auth-logo">
              <img
                src="/logotype-white.svg"
                alt="TierGates"
                class="auth-logo__img auth-logo__img--light"
              />
              <img src="/logotype-dark.svg" alt="" class="auth-logo__img auth-logo__img--dark" />
            </div>
            <p style="color: hsl(var(--muted-foreground)); font-size: var(--font-size-sm);">
              Loading...
            </p>
          </div>
        </div>
      }
    >
      {props.children}
    </Show>
  );
};

export default AuthGuard;
