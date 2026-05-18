import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

type Props = {
  visible: boolean;
  title: string;
  description?: string;
  onCancel: () => void;
  onConfirm: () => void;
};

export default function ConfirmModal({
  visible,
  title,
  description,
  onCancel,
  onConfirm,
}: Props) {
  return (
    <Modal transparent visible={visible} animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.box}>
          
          <Text style={styles.title}>{title}</Text>

          {description && (
            <Text style={styles.desc}>{description}</Text>
          )}

          <View style={styles.actions}>
            
            {/* CANCEL */}
            <TouchableOpacity
              style={styles.cancelBtn}
              onPress={onCancel}
            >
              <Text style={styles.cancelText}>Batal</Text>
            </TouchableOpacity>

            {/* CONFIRM */}
            <TouchableOpacity style={{ flex: 1 }} onPress={onConfirm}>
              <LinearGradient
                colors={['#199E76', '#AED63B']}
                style={styles.confirmBtn}
              >
                <Text style={styles.confirmText}>Keluar</Text>
              </LinearGradient>
            </TouchableOpacity>

          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  box: {
    width: '80%',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
  },

  title: {
    fontSize: 16,
    fontWeight: '700',
    textAlign: 'center',
  },

  desc: {
    marginTop: 8,
    textAlign: 'center',
    color: '#666',
  },

  actions: {
    flexDirection: 'row',
    marginTop: 20,
    gap: 10,
  },

  cancelBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ddd',
    alignItems: 'center',
  },

  cancelText: {
    color: '#666',
    fontWeight: '600',
  },

  confirmBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },

  confirmText: {
    color: '#fff',
    fontWeight: '600',
  },
});