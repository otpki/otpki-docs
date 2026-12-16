const reference = document.getElementById('otpki-api-reference');
const specUrl = new URL('../openapi/otpki.openapi.yaml', window.location.href);
const protoUrl = new URL(
  '../openapi/otpki-protos.tar.gz',
  window.location.href
);

const scalarColors = {
  'background-1': '--ifm-background-color',
  'background-2': '--ifm-background-surface-color',
  'background-3': '--ifm-code-background',
  'background-accent': '--ifm-menu-color-background-active',
  'border-color': '--ifm-toc-border-color',
  'color-1': '--ifm-font-color-base',
  'color-2': '--ifm-font-color-secondary',
  'color-3': '--ifm-font-color-secondary',
  'color-accent': '--ifm-color-primary',
  'link-color': '--ifm-font-color-base',
  'sidebar-background-1': '--ot-rail-background',
  'sidebar-border-color': '--ifm-toc-border-color',
  'sidebar-color-1': '--ifm-font-color-base',
  'sidebar-item-active-background': '--ifm-menu-color-background-active',
  'sidebar-item-hover-background': '--ifm-menu-color-background-hover'
};

function getHostRoot() {
  try {
    return window.parent !== window
      ? window.parent.document.documentElement
      : null;
  } catch {
    return null;
  }
}

function addProtoDownload() {
  if (document.getElementById('otpki-proto-download')) return;

  const link = document.createElement('a');
  link.id = 'otpki-proto-download';
  link.href = protoUrl.href;
  link.download = 'otpki-protos.tar.gz';
  link.textContent = 'Download Protos (Recommended)';

  const downloads = reference.querySelector('.download-container') ?? reference;
  downloads.before(link);
}

async function loadReference() {
  const response = await fetch(specUrl);
  if (!response.ok)
    throw new Error(`OpenAPI download failed (${response.status}).`);

  const hostRoot = getHostRoot();
  const config = {
    content: await response.text(),
    theme: 'default',
    layout: 'modern',
    showSidebar: true,
    showDeveloperTools: 'never',
    telemetry: false,
    proxyUrl: '',
    showOperationId: true,
    operationTitleSource: 'summary',
    orderRequiredPropertiesFirst: false,
    orderSchemaPropertiesBy: 'preserve',
    documentDownloadType: 'both',
    hideDarkModeToggle: true,
    forceDarkModeState: hostRoot?.dataset.theme,
    hideClientButton: true,
    persistAuth: false,
    defaultOpenFirstTag: true,
    expandAllParameters: true,
    agent: {disabled: true},
    mcp: {disabled: true},
    onLoaded: addProtoDownload
  };

  let viewer = window.Scalar.createApiReference(reference, config);
  if (!hostRoot) return;

  function syncTheme() {
    const theme = hostRoot.dataset.theme;
    if (theme !== config.forceDarkModeState) {
      // Scalar reads the forced color mode when the viewer mounts.
      viewer.destroy();
      config.forceDarkModeState = theme;
      viewer = window.Scalar.createApiReference(reference, config);
    }

    const hostColors = window.parent.getComputedStyle(hostRoot);
    for (const [name, token] of Object.entries(scalarColors)) {
      document.body.style.setProperty(
        `--scalar-${name}`,
        hostColors.getPropertyValue(token)
      );
    }
  }

  syncTheme();
  const observer = new MutationObserver(syncTheme);
  observer.observe(hostRoot, {
    attributes: true,
    attributeFilter: ['data-theme']
  });
  window.addEventListener('pagehide', () => observer.disconnect(), {
    once: true
  });
}

loadReference().catch((error) => {
  console.error(error);
  const message = document.getElementById('reference-error');
  message.textContent = 'The API reference could not be loaded.';
  message.hidden = false;
});
