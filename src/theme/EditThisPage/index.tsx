import Link from '@docusaurus/Link';
import Translate from '@docusaurus/Translate';
import type {Props} from '@theme/EditThisPage';

export default function PageHistoryLink({editUrl}: Props) {
  return (
    <Link to={editUrl}>
      <Translate id="theme.common.viewPageHistory">
        View page history on GitHub
      </Translate>
    </Link>
  );
}
