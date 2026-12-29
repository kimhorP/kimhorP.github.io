export default function NoScriptStyles() {
  return (
    <noscript>
      <style
        dangerouslySetInnerHTML={{
          __html: `
        /* Hide elements that require JavaScript */
        .js-only {
          display: none !important;
        }
      `,
        }}
      />
    </noscript>
  )
}
