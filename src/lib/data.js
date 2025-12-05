// Static data for Gyeongseo Park's portfolio

const staticData = {
  index: {
    name: 'Gyeongseo Park',
    title: 'Gyeongseo Park - ETRI Researcher',
    image: 'static/profile.svg',
    shortcontact: `**Researcher** at [ETRI](https://www.etri.re.kr/)

[Google Scholar](https://scholar.google.com/citations?user=X3QKUDEAAAAJ) | [Email](mailto:gspark@etri.re.kr)`,
    body: ['about', 'research', 'publications'],
    about: `## About Me

I am a researcher at **Electronics and Telecommunications Research Institute (ETRI)** in South Korea. My research focuses on **Computer Architecture** and **Computer Systems**, with particular emphasis on power management, energy efficiency, and system optimization for latency-critical workloads.`,
    research: `## Research Interests

- **Computer Architecture**: Power management, core allocation, and system optimization
- **Energy-Efficient Computing**: Dynamic power management for data center servers
- **Latency-Critical Systems**: Optimizing performance and energy for time-sensitive applications
- **System Security**: Hardware security including Row Hammer prevention and timing attacks
- **Network Processing**: Efficient packet processing in virtualized environments`
  },
  publications: [
    {
      title: 'Network packet processing mode-aware power management for data center servers',
      authors: 'KD Kang, G Park, NS Kim, D Kim',
      booktitle: 'IEEE Computer Architecture Letters',
      shortBooktitle: 'IEEE CAL',
      year: '2019',
      citations: '4',
      links: ''
    },
    {
      title: 'Improving the Efficiency of Power Management via Dynamic Interrupt Management',
      authors: 'KD Kang, H Park, G Park, D Kim',
      booktitle: '2020 IEEE 38th International Conference on Computer Design',
      shortBooktitle: 'ICCD 2020',
      year: '2020',
      citations: '2',
      links: ''
    },
    {
      title: 'Co-adjusting voltage/frequency state and interrupt rate for improving energy-efficiency of latency-critical applications',
      authors: 'KD Kang, H Park, G Park, D Kim',
      booktitle: 'IEEE Access',
      shortBooktitle: 'IEEE Access',
      year: '2020',
      citations: '1',
      links: ''
    },
    {
      title: 'Nmap: Power management based on network packet processing mode transition for latency-critical workloads',
      authors: 'KD Kang, G Park, H Kim, M Alian, NS Kim, D Kim',
      booktitle: 'MICRO-54: 54th Annual IEEE/ACM International Symposium on Microarchitecture',
      shortBooktitle: 'MICRO 2021',
      year: '2021',
      citations: '21',
      links: ''
    },
    {
      title: 'CoreNap: Energy Efficient Core Allocation for Latency-Critical Workloads',
      authors: 'G Park, KD Kang, M Kim, D Kim',
      booktitle: 'IEEE Computer Architecture Letters',
      shortBooktitle: 'IEEE CAL',
      year: '2022',
      citations: '2',
      links: ''
    },
    {
      title: 'Nohammer: Preventing row hammer with last-level cache management',
      authors: 'S Lee, KD Kang, G Park, NS Kim, D Kim',
      booktitle: 'IEEE Computer Architecture Letters',
      shortBooktitle: 'IEEE CAL',
      year: '2023',
      citations: '2',
      links: ''
    },
    {
      title: 'vSPACE: Supporting Parallel Network Packet Processing in Virtualized Environments through Dynamic Core Management',
      authors: 'G Park, M Kim, KD Kang, Y Jeon, S Kim, H Kim, D Kim',
      booktitle: 'Proceedings of the 2024 International Conference on Parallel Architectures and Compilation Techniques',
      shortBooktitle: 'PACT 2024',
      year: '2024',
      citations: '',
      links: ''
    },
    {
      title: 'BrokenSleep: Remote Power Timing Attack Exploiting Processor Idle States',
      authors: 'H Kim, KD Kang, G Park, S Lee, D Kim',
      booktitle: '2025 IEEE International Symposium on High Performance Computer Architecture',
      shortBooktitle: 'HPCA 2025',
      year: '2025',
      citations: '1',
      links: ''
    },
    {
      title: 'Co-UP: Comprehensive Core and Uncore Power Management for Latency-Critical Workloads',
      authors: 'KD Kang, G Park, D Kim',
      booktitle: '2025 Design, Automation & Test in Europe Conference',
      shortBooktitle: 'DATE 2025',
      year: '2025',
      citations: '',
      links: ''
    },
    {
      title: 'pNet-Gem5: Full-System Simulation With High-Performance Networking Enabled by Parallel Network Packet Processing',
      authors: 'J Shin, S Bang, G Park, D Kim',
      booktitle: 'IEEE Computer Architecture Letters',
      shortBooktitle: 'IEEE CAL',
      year: '2025',
      citations: '',
      links: ''
    },
    {
      title: 'EcoCore: Dynamic Core Management for Improving Energy Efficiency in Latency-Critical Applications',
      authors: 'G Park, M Kim, KD Kang, Y Jeon, S Kim, D Kim',
      booktitle: 'Proceedings of the 58th IEEE/ACM International Symposium on Microarchitecture',
      shortBooktitle: 'MICRO 2025',
      year: '2025',
      citations: '',
      links: ''
    }
  ]
};

export async function getData() {
  return {
    index: staticData.index,
    publications: staticData.publications,
  };
}
