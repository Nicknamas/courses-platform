const svgResources = new Map<string, string>()

function loadIcons() {
  const modules = import.meta.glob('../../assets/icons/**/*.svg', {
    eager: true,
    import: 'default',
    query: '?raw',
  })

  for (const fileName in modules) {
    const name = fileName.substring(
      fileName.lastIndexOf('/') + 1,
      fileName.length - 4,
    )

    svgResources.set(name, String(modules[fileName]))
  }
}

function getSvgIcon(name: string) {
  return svgResources.get(name)
}

export { getSvgIcon, loadIcons, svgResources }
