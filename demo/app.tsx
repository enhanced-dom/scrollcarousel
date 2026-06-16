import React, { PropsWithChildren, useState } from 'react'
import { faCaretRight, faCaretLeft, faCaretUp, faCaretDown } from '@fortawesome/free-solid-svg-icons'

import { Scrollcarousel } from './scrollcarousel.component'
import { Icon } from './icon.component'
import * as styles from './app.pcss'
import { Checkbox } from './checkbox.component'

const Tag = ({ children }: PropsWithChildren) => {
  return (
    <div
      style={{
        padding: '0.5rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-around',
        border: '1px solid black',
        borderRadius: '0.5rem',
      }}
    >
      {children}
    </div>
  )
}

export const App = () => {
  const [orientation, setOrientation] = useState(Scrollcarousel.orientations.HORIZONTAL)
  return (
    <div className={styles.container}>
      <Scrollcarousel orientation={orientation} className={styles.carousel}>
        <Tag>Lalal1</Tag>
        <Tag>Lalal2</Tag>
        <Tag>Lalal3</Tag>
        <Tag>Lalal4</Tag>
        <Tag>Lalal5</Tag>
        <Tag>Lalal6</Tag>
        <Tag>Lalal7</Tag>
        <Tag>Lalal8</Tag>
        <Tag>Lalal9</Tag>
        <Tag>Lalal10</Tag>
        <Tag>Lalal11</Tag>
        <Icon
          config={{ ...(orientation === Scrollcarousel.orientations.VERTICAL ? faCaretUp : faCaretLeft), namespace: 'fa5' }}
          slot={Scrollcarousel.sectionIdentifiers.BACWARD_SCROLL}
        />
        <Icon
          config={{ ...(orientation === Scrollcarousel.orientations.VERTICAL ? faCaretDown : faCaretRight), namespace: 'fa5' }}
          slot={Scrollcarousel.sectionIdentifiers.FORWARD_SCROLL}
        />
      </Scrollcarousel>
      <Checkbox
        value={orientation === Scrollcarousel.orientations.VERTICAL}
        onChange={(e) => setOrientation(e.target.value ? Scrollcarousel.orientations.VERTICAL : Scrollcarousel.orientations.HORIZONTAL)}
      />
    </div>
  )
}
