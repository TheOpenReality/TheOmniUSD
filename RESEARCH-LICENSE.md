# TheOmniUSD Research License

[TheOmniUSD project website](https://theopenreality.github.io/TheOmniUSD/)

**Licensor and release.** “TheOpenReality” is the project name used in this License. “Licensor” means the legal entity identified as granting this License on the official download page for the Dataset release you select. The Licensor’s legal name, contact details and the release identifier displayed before acceptance form part of this agreement. If any of these details are missing, request them through the project website before accepting.

**Key terms.** Eligible universities and research institutions and their affiliated researchers may use the Dataset free of charge for non-commercial research and teaching. You may train models and publish papers. You may not publicly redistribute the assets. Sharing trained weights requires downstream acceptance of non-commercial terms. Commercial use of trained weights requires a separate agreement. Sections 5–8 explain these limits. Sections 11–12 address termination, warranties and liability.

## 1. Acceptance and eligibility

This agreement takes effect on the date you affirmatively accept it for the identified Dataset release. Keep a copy of the accepted version and release identifier. If you do not accept, do not download or use the Dataset under this agreement.

“You” means either an Eligible Institution whose authorized representative accepts this agreement or an eligible individual who accepts personally. You may bind an institution only if authorized to do so. Individual acceptance grants no rights to your institution or employer.

An **Eligible Institution** is a recognized university or college, a public research institute, or a nonprofit research or educational institution. An **eligible individual** is a faculty member, researcher, employee or student affiliated with an Eligible Institution and acting within that academic role. Companies, corporate research labs and persons acting on their behalf require separate authorization.

## 2. Scope

**Dataset** means the files expressly offered under this License in the release you accept, including designated 3D models, USD files, meshes, textures, materials, collision shapes, joints, physical parameters, annotations and metadata. This License covers later releases only if expressly offered and accepted under this version.

**Derivative Assets** are adaptations retaining protected elements of the Dataset, including edited, converted, simplified, retextured or reconstructed assets and scenes embedding those elements.

**Research Outputs** include results, metrics, images, videos, sensor observations, demonstrations, trajectories and synthetic data generated through permitted use. They exclude Dataset files, Derivative Assets and Trained Models.

**Trained Models** are model weights, checkpoints, policies, adapters and other learned parameters trained or fine-tuned using the Dataset or Research Outputs as training data, including later versions incorporating those learned parameters. Independently developed architectures, code and untouched base weights are excluded.

Separate terms govern website code, the technical report, website media and any files expressly identified as separately licensed. This License does not change prior valid grants or restrict rights available independently under applicable law.

## 3. Permitted purposes

**Non-Commercial Research** means research, education and scholarly dissemination undertaken primarily to advance knowledge or teach, without a principal objective of commercial advantage, product development or proprietary services for a commercial beneficiary.

Salary, tuition, public grants, ordinary publication fees and unrestricted industry funding do not by themselves disqualify a project. An industry-funded university study qualifies if the institution controls the research, may publish its findings and owes the sponsor no exclusive rights, privileged access to assets or proprietary deliverables. A sponsor receives no rights under this License.

A university lab may study robot manipulation and publish the results. It may not use this License to train a policy for delivery to a company for product integration.

## 4. License grant and access

For the term in Section 11, The Licensor grants you a worldwide, royalty-free, non-exclusive, non-transferable and non-sublicensable license under the rights it controls to do the following for Non-Commercial Research:

1. Download, store, back up and reproduce the Dataset in secure environments.
2. Modify assets, convert formats, create scenes and build Derivative Assets.
3. Render, simulate and generate synthetic data and demonstrations without an internal volume limit.
4. Train, fine-tune, validate, evaluate and benchmark models, including robotic policies and world models.
5. Use assets in supervised classes and demonstrations and share results as permitted in Sections 5 and 6.

An institutional licensee may give access to eligible members of its institution who have agreed in writing to comply with these terms. It is responsible for managing their access. Individual licensees may work together in a restricted workspace only if each has independently accepted this License for the same release. Each external collaborating institution or individual must obtain its own authorization. Do not send copies to unlicensed collaborators.

You may use secure cloud storage and computing services acting solely on your behalf under terms that prohibit independent use, model training for the provider and unauthorized disclosure. Limit access to authorized users, safeguard credentials and promptly notify the Licensor of unauthorized access.

## 5. Publications and research data

You may publish papers, theses, aggregate results, figures, videos and demonstrations, including through commercial academic publishers and paid conferences. You may grant publishers the rights necessary to disseminate those publications. You may release independently written code and configurations under terms of your choice if they contain no Dataset files or Derivative Assets.

You may share limited examples of Research Outputs needed to illustrate findings or reproduce specific reported experiments, including supplementary materials. You must not include extractable assets or enable substantial recovery of the underlying models, textures or asset collection.

**Prior written permission is required to distribute Research Outputs as a standalone dataset, training corpus, hosted data service or reusable benchmark collection, regardless of size.** This includes distribution in installments. You may instead publish generation scripts that require users to obtain their own licensed copy of the Dataset. Publishing a benchmark protocol, scores or a leaderboard without distributing the underlying data is permitted.

## 6. Trained Models and evaluation

You may use Trained Models internally for Non-Commercial Research. You may distribute them to eligible recipients only if all of the following conditions are met:

1. The model does not expose Dataset files or Derivative Assets in extractable form or function as a substitute asset library.
2. Before access, each recipient affirmatively accepts written terms limiting use to Non-Commercial Research, requiring separate written authorization from the Licensor for commercial use and imposing equivalent conditions on further distribution.
3. You identify the Dataset release, credit the Licensor, disclose these restrictions on the model card and retain evidence of acceptance.
4. You have the right to impose these conditions under all relevant third-party model and software licenses.

Do not release covered weights under unrestricted terms or through an ungated download. Recipients receive no rights to the Dataset itself. These conditions are contractual obligations of the parties accepting them. They do not confer ownership of your models on the Licensor.

**Evaluation only.** Testing a pre-existing model in permitted academic research does not subject it to the Trained Model restrictions if neither the Dataset nor resulting observations or feedback are used to update its learned parameters. This License does not restrict later commercialization of that unchanged model. Commercial evaluation of a product remains subject to Section 7.

## 7. Uses requiring separate authorization

Without a separate written agreement with the Licensor, you may not:

- Sell, sublicense, rent, redistribute or provide public access to the Dataset or Derivative Assets, including through repositories, APIs, simulators or asset libraries.
- Use the Dataset or Derivative Assets for company R&D, commercial testing, paid services, product development or deployment.
- Use Research Outputs as training data for a commercial project or sell them as a data product.
- Commercially deploy, sell, license or transfer a Trained Model to a company, including a university spinout, for commercial exploitation.
- Circumvent access controls or remove rights notices from distributed materials.

Before changing a project's purpose or transferring results to a company, obtain a separate agreement for any restricted use. Requests should identify the institution, Dataset release, intended use, proposed recipients and materials involved. Silence does not constitute permission.

## 8. Attribution

When publicly reporting work materially relying on the Dataset, cite the technical report listed on the project website and identify the release used. For videos, demos and model cards, a credit in the accompanying description is sufficient:

> This work uses TheOmniUSD by TheOpenReality. https://theopenreality.github.io/TheOmniUSD/

Identify material modifications where relevant. Do not imply endorsement. Attribution alone does not authorize redistribution.

## 9. Intellectual property

Subject to third-party rights, the Licensor owns and retains all intellectual property rights in its original contributions to TheOmniUSD, including its 3D assets, annotations, associated metadata and proprietary production pipelines. No ownership rights are transferred under this License.

You and your institution retain your respective rights in original modifications, independently created software, publications, Research Outputs and Trained Models, subject to the underlying rights in the Dataset and the use and distribution obligations you accept here. The Licensor claims no ownership of your research by virtue of this License.

No rights are granted to internal production tools, generation pipelines, unpublished materials, trademarks or logos except for factual identification as permitted by law.

## 10. Third-party materials

Consult the release manifest and file-level notices for third-party materials. Their respective terms govern those components. The Licensor grants only rights it is authorized to grant. Obtain any further permissions required for your use.

## 11. Term and termination

This License continues for the duration of the licensed rights unless terminated earlier. Your authority to access and use the Dataset ends when you cease to qualify under Section 1. An institution must revoke departing members' access. You may terminate by written notice and discontinuing use.

The Licensor may terminate by written notice if a material breach remains uncured 30 days after notice describing it. It may terminate immediately by written notice for intentional unauthorized redistribution or commercial exploitation.

On termination or loss of eligibility, stop using the Dataset and Derivative Assets and delete copies under your control within 30 days. Legally required archival copies and inaccessible routine backups may be retained solely for compliance or until ordinary backup rotation. Do not restore them for research.

Lawfully published papers and accompanying materials need not be withdrawn. Independent grants to compliant recipients remain effective. You may retain and cite your findings. Restrictions on further use and distribution of existing Research Outputs and Trained Models, attribution duties, ownership provisions and Sections 12–13 survive to the extent applicable.

## 12. Warranties, safety and liability

**The Dataset is provided “as is” and “as available.”** To the extent permitted by law, the Licensor disclaims warranties of accuracy, fitness for a particular purpose, merchantability and non-infringement. Simulated properties and behavior may differ from real objects. Independently validate results and safety before operating physical equipment.

**To the extent permitted by law, the Licensor excludes liability for indirect or consequential losses arising from use of the Dataset.** Nothing limits liability for fraud, intentional misconduct, gross negligence, death or personal injury, or any liability that applicable law does not allow the parties to exclude or limit.

## 13. General terms

The parties will first seek to resolve disputes in good faith. This License does not designate a governing law or an exclusive forum. Applicable law and jurisdiction are determined under the legal rules that apply to the dispute. Either party may seek urgent relief from a court of competent jurisdiction.

Send notices and commercial licensing requests to the Licensor using the contact details displayed at acceptance. The Licensor may send notices to the address you supplied at acceptance. Either party may update its contact details by written notice. A separate written agreement signed by both parties prevails for the subject matter it expressly covers. Changes to an accepted version require mutual agreement. A later website update does not amend that version.

If any provision is unenforceable, the remaining provisions continue in effect to the extent permitted by law. A delay in enforcing a right does not waive it.
