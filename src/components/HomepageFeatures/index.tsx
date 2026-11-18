import type {ReactNode} from 'react';
import {useDocsData} from '@docusaurus/plugin-content-docs/client';
import {Card, CardGrid} from '@site/src/components/Card';

import styles from './styles.module.css';

const topics = [
  {
    title: '产品介绍',
    docId: 'product/p30',
    description: '了解 P30 产品参数、硬件配置和运动性能。',
  },
  {
    title: '遥控器操作指南',
    docId: 'remote-control/index',
    description: '查看带屏遥控器和手柄的模式切换、速度控制与策略选择操作。',
  },
  {
    title: 'LatentOS SDK',
    docId: 'intro',
    description: '从安装和连接开始，通过 C++、Python 或 ROS 2 开发机器人应用。',
  },
  {
    title: '选装设备',
    docId: 'peripherals/index',
    description: '查看选装设备的驱动、配套软件安装和基本验证方法。',
  },
];

export function useHomepageTopicsVersion() {
  const {versions} = useDocsData('default');
  const hasAllTopics = (version: (typeof versions)[number]) =>
    topics.every((topic) => version.docs.some((doc) => doc.id === topic.docId));
  // Prefer the default published version; new topics can be previewed before release.
  const version =
    versions.find((item) => item.isLast && hasAllTopics(item)) ??
    versions.find(hasAllTopics);

  if (!version) {
    throw new Error('No documentation version contains all homepage topics');
  }

  return version;
}

export default function HomepageFeatures(): ReactNode {
  const version = useHomepageTopicsVersion();

  return (
    <section id="topics" className={styles.features} aria-label="文档主题">
      <div className="container">
        <CardGrid className={styles.topicGrid}>
          {topics.map(({docId, ...item}) => (
            <Card
              key={docId}
              {...item}
              to={version.docs.find((doc) => doc.id === docId)!.path}
            />
          ))}
        </CardGrid>
      </div>
    </section>
  );
}
