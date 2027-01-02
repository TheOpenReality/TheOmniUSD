<h1 align="center">TheOmniUSD</h1>

<p align="center">
  <strong>A Comprehensive Dataset of Sim-Ready 3D Assets</strong><br>
  <a href="https://github.com/TheOpenReality">TheOpenReality Research</a>
</p>

<p align="center">
  <a href="https://theopenreality.github.io/TheOmniUSD/">Project page</a> ·
  <a href="https://github.com/TheOpenReality/TheOmniUSD">TheOmniUSD</a> ·
  <a href="https://github.com/TheOpenReality/omniusd-plugins">Agent Plugin</a> ·
  <a href="https://omniusd.theopenreality.com/">Asset library</a> ·
  <a href="https://theopenreality.github.io/TheOmniUSD/assets/film/showcase.mp4">Asset showcase (1:19)</a> ·
  <a href="https://theopenreality.github.io/TheOmniUSD/assets/film/theomniusd-v12.mp4">Project overview (2:31)</a> ·
  <a href="https://theopenreality.github.io/TheOmniUSD/#videos">Demos</a> ·
  <a href="public/report/TheOmniUSD.pdf">Technical report</a> ·
  <a href="https://theopenreality.github.io/TheOmniUSD/assets/TheOmniUSD.pdf">High-resolution PDF</a> ·
  <a href="https://theopenreality.github.io/TheOmniUSD/#authors">Authors and affiliations</a> ·
  <a href="#citation">BibTeX</a>
</p>

<p align="center">
  <a href="https://theopenreality.github.io/TheOmniUSD/assets/demos/g1.mp4"><img src="public/assets/demos/g1-hero.webp" width="32%" alt="Watch a simulated Unitree G1 press the piano keys"></a>
  <a href="https://theopenreality.github.io/TheOmniUSD/assets/demos/motion00.mp4"><img src="public/assets/demos/motion00-hero.webp" width="32%" alt="Watch the piano keys follow an animated pianist’s fingers"></a>
  <a href="https://theopenreality.github.io/TheOmniUSD/assets/demos/cad01.mp4"><img src="public/assets/demos/cad01-hero.webp" width="32%" alt="Watch the grand piano come apart and reassemble"></a>
</p>

<p align="center">
  <strong>One piano, three applications.</strong><br>
  The same 88 keys respond to a robot’s touch, follow an animated pianist’s fingers, and separate from the frame to reveal their pivots.
</p>

**TheOmniUSD** is a library of editable OpenUSD models for physics simulation. Each model includes geometry, materials, collision shapes, and joints that define how its parts move. In our [headphone model](https://theopenreality.github.io/TheOmniUSD/#articulation), the headband sliders extend 20 mm and the ear cups swivel 90°.

Our modeling plan covers **100,000 structural variants** across **15,072 object types** in **10 categories**.

[![A selection of 45 assets, from a miniature clock to a motor home, shown at different scales](public/assets/collection.webp)](https://omniusd.theopenreality.com/)

## Learning from simulation

We collected **5,340 robot demonstrations** across 2,670 layouts with 68 target assets. In our RoboDojo evaluation, π<sub>0.5</sub> succeeded in **84 of 450** pickup trials when we added these demonstrations to training, up from **37 of 450** with RoboDojo alone.

[View training examples and evaluation results](https://theopenreality.github.io/TheOmniUSD/#learning) · [Physical Intelligence · Data collection, training and evaluation code](https://github.com/TheOpenReality/omniusd-physical-intelligence)

## Citation

```bibtex
@techreport{theomniusd2026,
  title = {{TheOmniUSD}: A Comprehensive Dataset of Sim-Ready 3D Assets},
  author = {Yuxuan Cong and Rongmao Yan and Chong Su and Zhuoyue Peng and
    Yuhu Guo and RenJie Zhou and Zihan Hong and Junjue Liao and
    Yongyan Xu and Yuhong Mo and Caoliwen Wang and Zhiyang Dou and
    Runyi Yang and Hanxiao Jiang and Chenghao Qian and Yiming Li and
    Lingdong Kong and Guangming Wang and Olaf Wysocki and Peter Yichen Chen and
    Fangcheng Zhong},
  institution = {TheOpenReality Research},
  year = {2026},
  month = dec
}
```

## License

- **Website source code.** The original website source code
  and website template are licensed under the
  [MIT License](LICENSE).

- **Images, demonstration videos, and technical report.** See the
  [asset license and attribution guidelines](public/ASSET-LICENSE.md)
  for the terms covering the original materials in this repository.

- **TheOmniUSD dataset.** The dataset is available free of
  charge to universities and nonprofit research institutions
  for non-commercial research and educational purposes under
  the [TheOmniUSD Research License](RESEARCH-LICENSE.md).
  Commercial use requires a separate license.

- **Third-party fonts.** The bundled Inter and IBM Plex fonts
  are distributed under the SIL Open Font License 1.1. See [Inter license](public/assets/fonts/inter-license.txt) and [IBM Plex license](public/assets/fonts/plex-license.txt).

## Intellectual Property

TheOpenReality owns and retains all intellectual property rights in TheOmniUSD, including its original 3D assets, annotations, associated metadata, and proprietary production pipelines.

No ownership rights are transferred under the above licenses.

For commercial licensing and industry partnerships, please
contact [TheOpenReality](https://theopenreality.com/).
