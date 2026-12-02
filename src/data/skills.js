import {
  siPython, siJavascript, siCplusplus, siKotlin,
  siVuedotjs, siThreedotjs, siPlatformio, siEspressif, siBluetooth, siModelcontextprotocol,
  siTerraform, siDocker, siGit, siGithub,
} from 'simple-icons'
import { genericCloud, genericKey } from './icons'

// 小見出しは英語、中身は技術名(各作品の「使用技術」から。本人が作品で使ったものだけを載せる)
// Terraform の記述言語(HCL)は、Tools の Terraform にまとめた
export const skillGroups = [
  {
    title: 'Languages',
    items: [
      { name: 'Python', icon: siPython },
      { name: 'JavaScript', icon: siJavascript },
      { name: 'Kotlin', icon: siKotlin },
      { name: 'C++ (Arduino)', icon: siCplusplus },
    ],
  },
  {
    title: 'Frameworks & Libraries',
    items: [
      { name: 'Vue.js 3', icon: siVuedotjs },
      { name: 'Three.js', icon: siThreedotjs },
      { name: 'MCP', icon: siModelcontextprotocol },
      { name: 'PlatformIO', icon: siPlatformio },
      { name: 'ESP32', icon: siEspressif },
      { name: 'BLE', icon: siBluetooth },
    ],
  },
  {
    title: 'Tools & Infrastructure',
    items: [
      { name: 'AWS', icon: genericCloud },
      { name: 'Terraform', icon: siTerraform },
      { name: 'OAuth 2.1', icon: genericKey },
      { name: 'Docker', icon: siDocker },
      { name: 'Git', icon: siGit },
      { name: 'GitHub', icon: siGithub },
    ],
  },
]
