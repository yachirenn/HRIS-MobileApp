import React from 'react';
import { View, StyleSheet } from 'react-native';
import Skeleton from './Skeleton';

export default function ProfileSkeleton() {
  return (
    <View style={styles.container}>
      
      {/* PROFILE CARD */}
      <View style={styles.profileCard}>
        <Skeleton width={64} height={64} style={styles.avatar} />

        <View style={{ marginLeft: 12, flex: 1 }}>
          <Skeleton width="70%" height={18} />
          <Skeleton width="40%" height={12} style={{ marginTop: 6 }} />
        </View>
      </View>

      {/* SECTION */}
      {[1, 2, 3].map((_, i) => (
        <View key={i} style={styles.sectionWrapper}>
          
          {/* SECTION TITLE */}
          <Skeleton width={100} height={12} style={{ marginBottom: 10 }} />

          {/* CARD */}
          <View style={styles.card}>
            {[1, 2, 3].map((__, j) => (
              <View
                key={j}
                style={[
                  styles.item,
                  j !== 0 && styles.borderTop,
                ]}
              >
                {/* ICON */}
                <Skeleton width={16} height={16} />

                {/* TEXT */}
                <Skeleton
                  width="50%"
                  height={12}
                  style={{ marginLeft: 10 }}
                />

                {/* RIGHT ICON */}
                <Skeleton width={12} height={12} />
              </View>
            ))}
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 16,
  },

  profileCard: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    padding: 16,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },

  avatar: {
    borderRadius: 32,
  },

  sectionWrapper: {
    marginTop: 16,
  },

  card: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    borderRadius: 14,
    paddingVertical: 4,
  },

  item: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 14,
  },

  borderTop: {
    borderTopWidth: 1,
    borderTopColor: '#F3F3F3',
  },
});